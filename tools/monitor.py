#!/usr/bin/env python3
"""Uptime and link monitor for the site (standard library only).

Checks, with retries so a single network blip does not raise an alert:
  - every page loads (HTTP 200), contains its own markup, and answers in time
  - the CSS, JS, icon sprite and a font file load
  - an unknown path returns the custom 404 page
  - the live demo apps answer
  - every link on the pages: internal files exist, GitHub pages exist,
    YouTube videos are still public (via YouTube's oEmbed endpoint)

Writes a Markdown report to monitor-report.md and exits 1 if anything failed.
Run locally:  python3 tools/monitor.py            (SIMULATE_FAILURE=1 to test alerts)
"""
import hashlib, html, os, re, sys, time, urllib.error, urllib.parse, urllib.request

SITE = os.environ.get('SITE_URL', 'https://ammar-banna.github.io').rstrip('/')
PAGES = ['/', '/projects.html', '/skills.html', '/cv.html']
ASSETS = ['/css/style.css', '/js/script.js', '/assets/icons.svg',
          '/assets/fonts/ibm-plex-sans-arabic-latin-400-normal.woff2']
DEMOS = ['https://AmmarMBanna.pythonanywhere.com', 'https://surveyasp8.runasp.net/']
SLOW_SECONDS = 5.0          # a page slower than this (best of the attempts) counts as a problem
TIMEOUT = 25                # per request
DEMO_TIMEOUT = 45           # free hosting can take a while to wake up
RETRY_WAITS = [5, 20]       # seconds between attempts (3 attempts in total)
# Hosts that refuse automated requests or need a login; checking them would only give false alarms
SKIP_HOSTS = {'linkedin.com', 'www.linkedin.com', 'wa.me', 'www.youtube-nocookie.com'}
UA = 'site-monitor/1.0 (+https://github.com/Ammar-Banna/Ammar-Banna.github.io)'


def fetch(url, timeout=TIMEOUT, method='GET'):
    """One request. Returns (status, seconds, body_text or '')."""
    req = urllib.request.Request(url, method=method, headers={'User-Agent': UA, 'Accept-Encoding': 'identity'})
    t = time.monotonic()
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            body = r.read(2_000_000) if method == 'GET' else b''
            return r.status, time.monotonic() - t, body.decode('utf-8', 'replace')
    except urllib.error.HTTPError as e:
        body = e.read(200_000).decode('utf-8', 'replace') if method == 'GET' else ''
        return e.code, time.monotonic() - t, body
    except Exception as e:  # timeout, DNS, TLS, connection reset
        return f'{type(e).__name__}: {e}', time.monotonic() - t, ''


def check(url, ok, timeout=TIMEOUT, slow=None):
    """Retry until ok(status, body) holds. Returns (passed, detail, best_seconds, body)."""
    best, last = None, ''
    for attempt in range(len(RETRY_WAITS) + 1):
        status, secs, body = fetch(url, timeout)
        good = ok(status, body)
        if good and (slow is None or secs <= slow):
            return True, f'{status} in {secs:.1f}s', secs, body
        best = secs if best is None else min(best, secs)
        last = f'{status} in {secs:.1f}s' + ('' if good else ' (unexpected response)')
        if attempt < len(RETRY_WAITS):
            time.sleep(RETRY_WAITS[attempt])
    if slow is not None and ok(status, body):
        return False, f'slow: best of 3 attempts took {best:.1f}s (limit {slow:.0f}s)', best, body
    return False, last, best, body


def links_in(text, base):
    found = set()
    for m in re.finditer(r'(?:href|src|data-full)="([^"]+)"', text):
        found.add(urllib.parse.urljoin(base, html.unescape(m.group(1))))
    return found


def main():
    results = []   # (group, target, passed, detail)
    simulate = os.environ.get('SIMULATE_FAILURE', '').lower() in ('1', 'true', 'yes')

    page_bodies = {}
    for p in PAGES:
        url = SITE + p
        ok, detail, _, body = check(url, lambda s, b: s == 200 and 'js/script.js' in b and '</html>' in b, slow=SLOW_SECONDS)
        results.append(('Page', url, ok, detail))
        page_bodies[url] = body
    for a in ASSETS:
        ok, detail, _, _ = check(SITE + a, lambda s, b: s == 200)
        results.append(('File', SITE + a, ok, detail))
    url = SITE + '/this-page-does-not-exist-' + str(int(time.time()))
    ok, detail, _, _ = check(url, lambda s, b: s == 404 and 'Page not found' in b)
    results.append(('404 page', url, ok, detail))
    for d in DEMOS:
        ok, detail, _, _ = check(d, lambda s, b: s == 200, timeout=DEMO_TIMEOUT)
        results.append(('Demo app', d, ok, detail))

    # Links: from the pages, plus the header/footer links that script.js builds
    script = fetch(SITE + '/js/script.js')[2]
    targets = set()
    for base, body in page_bodies.items():
        targets |= links_in(body, base)
    targets |= {u for u in re.findall(r'https://[^\s"\'<>`\\]+', script) if '${' not in u}
    checked = 0
    unique = {urllib.parse.urlunsplit(urllib.parse.urlsplit(u)._replace(fragment='')) for u in targets}
    for u in sorted(unique):
        parts = urllib.parse.urlsplit(u)
        if parts.scheme not in ('http', 'https') or parts.hostname in SKIP_HOSTS:
            continue
        if u.rstrip('/') in {x.rstrip('/') for x in DEMOS} or u.rstrip('/') == SITE:
            continue
        host = parts.hostname or ''
        if host in ('www.youtube.com', 'youtube.com') and ('watch' in parts.path or '/embed/' in parts.path):
            vid = (urllib.parse.parse_qs(parts.query).get('v') or [parts.path.rsplit('/', 1)[-1]])[0]
            probe = 'https://www.youtube.com/oembed?format=json&url=' + urllib.parse.quote('https://www.youtube.com/watch?v=' + vid)
            ok, detail, _, _ = check(probe, lambda s, b: s == 200)
            results.append(('Video', 'https://www.youtube.com/watch?v=' + vid, ok, detail if ok else detail + ' (removed or private?)'))
        elif host == urllib.parse.urlsplit(SITE).hostname or host in ('github.com',):
            ok, detail, _, _ = check(u, lambda s, b: s == 200)
            results.append(('Link', u, ok, detail))
        else:
            continue
        checked += 1

    if simulate:
        results.append(('Test', 'SIMULATE_FAILURE', False, 'simulated failure to test the alert'))

    failed = [r for r in results if not r[2]]
    lines = [f'## Site monitor: {"FAILED" if failed else "all good"}', '',
             f'{len(results) - len(failed)} of {len(results)} checks passed ({checked} links). '
             f'Run at {time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime())}.', '']
    if failed:
        lines += ['### Problems', '', '| Check | Target | Result |', '|---|---|---|']
        lines += [f'| {g} | {t} | {d} |' for g, t, _, d in failed]
        lines += ['']
    lines += ['<details><summary>All checks</summary>', '', '| Check | Target | Result |', '|---|---|---|']
    lines += [f'| {g} | {t} | {"ok " if p else "FAIL "}{d} |' for g, t, p, d in results]
    lines += ['', '</details>']
    # Signature of *which* checks fail and how (timings removed): the workflow only
    # notifies again when this changes, so a long outage does not alert every hour.
    sig_src = '\n'.join(sorted(f'{g}|{t}|' + re.sub(r'[0-9.]+s\b|\d+', '#', d) for g, t, _, d in failed))
    sig = hashlib.sha1(sig_src.encode()).hexdigest()[:12] if failed else ''
    lines += ['', f'<!-- sig:{sig} -->'] if sig else []
    report = '\n'.join(lines) + '\n'
    with open('monitor-report.md', 'w', encoding='utf-8') as f:
        f.write(report)
    with open('monitor-sig.txt', 'w', encoding='utf-8') as f:
        f.write(sig)
    print(report)
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main())
