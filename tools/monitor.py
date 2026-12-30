#!/usr/bin/env python3
"""Uptime and link monitor for the site (standard library only).

Checks, with retries so a single network blip does not raise an alert:
  - every page loads (HTTP 200), contains its own markup, and answers in time
  - the CSS, JS, icon sprite and a font file load
  - an unknown path returns the custom 404 page
  - the live demo apps answer
  - every link and image on the pages, in both languages: internal files, GitHub
    pages and demo pages open, YouTube videos are still public (via oEmbed)

Writes a Markdown report to monitor-report.md and exits 1 if anything failed.
Run locally:  python3 tools/monitor.py            (SIMULATE_FAILURE=1 to test alerts)
"""
import hashlib
import html
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

SITE = os.environ.get('SITE_URL', 'https://ammar-banna.github.io').rstrip('/')
PAGES = ['/', '/projects.html', '/skills.html', '/cv.html']
ASSETS = ['/css/fonts.css', '/css/style.css', '/js/translations.js', '/js/main.js', '/assets/icons.svg',
          '/assets/fonts/ibm-plex-sans-arabic-latin-400-normal.woff2']
DEMO_HOSTS = {'ammarmbanna.pythonanywhere.com', 'surveyasp8.runasp.net'}
SLOW_SECONDS = 5.0          # a page slower than this (best of the attempts) counts as a problem
TIMEOUT = 25                # per request
DEMO_TIMEOUT = 45           # free hosting can take a while to wake up
RETRY_WAITS = [5, 20]       # seconds between attempts (3 attempts in total)
# Hosts that refuse automated requests or need a login; checking them would only give false alarms
SKIP_HOSTS = {'linkedin.com', 'www.linkedin.com', 'wa.me'}
UA = 'site-monitor/1.0 (+https://github.com/Ammar-Banna/Ammar-Banna.github.io)'


def fetch(url, timeout=TIMEOUT):
    """One request. Returns (status or error text, seconds, body)."""
    request = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Encoding': 'identity'})
    started = time.monotonic()
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            status, body = response.status, response.read(2_000_000)
    except urllib.error.HTTPError as error:
        status, body = error.code, error.read(200_000)
    except Exception as error:  # timeout, DNS, TLS, connection reset
        status, body = f'{type(error).__name__}: {error}', b''
    return status, time.monotonic() - started, body.decode('utf-8', 'replace')


def is_ok(status, body):
    return status == 200


def check(url, ok=is_ok, timeout=TIMEOUT, slow=None):
    """Retry until ok(status, body) holds, in time. Returns (passed, detail, body)."""
    best = None
    for wait in [*RETRY_WAITS, None]:
        status, seconds, body = fetch(url, timeout)
        good = ok(status, body)
        if good and (slow is None or seconds <= slow):
            return True, f'{status} in {seconds:.1f}s', body
        best = seconds if best is None else min(best, seconds)
        if wait is not None:
            time.sleep(wait)
    if good:
        return False, f'slow: best of {len(RETRY_WAITS) + 1} attempts took {best:.1f}s (limit {slow:.0f}s)', body
    return False, f'{status} in {seconds:.1f}s (unexpected response)', body


def without_fragment(url):
    return urllib.parse.urlsplit(url)._replace(fragment='').geturl()


def links_in_page(text, base):
    """Links and images, including the per-language ones in data-src-ar and similar."""
    values = re.findall(r'(?:href|src|data-(?:src|full)(?:-en|-ar)?)="([^"]+)"', text)
    return {urllib.parse.urljoin(base, html.unescape(value)) for value in values}


def links_in_script(text):
    return {url for url in re.findall(r'https://[^\s"\'<>`\\]+', text) if '${' not in url}


def check_pages():
    """Returns the results and the links found on the pages and in the scripts."""
    def is_page(status, body):
        return status == 200 and 'js/main.js' in body and '</html>' in body

    results, links = [], set()
    for path in PAGES:
        url = SITE + path
        passed, detail, body = check(url, is_page, slow=SLOW_SECONDS)
        results.append(('Page', url, passed, detail))
        links |= links_in_page(body, url)
    for path in ASSETS:
        passed, detail, body = check(SITE + path)
        results.append(('File', SITE + path, passed, detail))
        if path.endswith('.js'):   # header, footer and texts with links
            links |= links_in_script(body)

    url = f'{SITE}/this-page-does-not-exist-{int(time.time())}'
    passed, detail, _ = check(url, lambda status, body: status == 404 and 'Page not found' in body)
    results.append(('404 page', url, passed, detail))
    return results, links


def check_link(url):
    """Returns one result, or None for a link that cannot be checked."""
    parts = urllib.parse.urlsplit(url)
    if parts.scheme not in ('http', 'https') or parts.hostname in SKIP_HOSTS:
        return None

    if parts.hostname in ('www.youtube.com', 'youtube.com') and ('watch' in parts.path or '/embed/' in parts.path):
        video_id = (urllib.parse.parse_qs(parts.query).get('v') or [parts.path.rsplit('/', 1)[-1]])[0]
        video = 'https://www.youtube.com/watch?v=' + video_id
        passed, detail, _ = check('https://www.youtube.com/oembed?format=json&url=' + urllib.parse.quote(video))
        return 'Video', video, passed, detail if passed else detail + ' (removed or private?)'

    if parts.hostname in DEMO_HOSTS:
        passed, detail, _ = check(url, timeout=DEMO_TIMEOUT)
        return 'Demo app', url, passed, detail

    if parts.hostname in ('github.com', urllib.parse.urlsplit(SITE).hostname):
        passed, detail, _ = check(url)
        return 'Link', url, passed, detail

    return None


def signature(failed):
    """Identifies which checks fail and how (timings removed). The workflow only
    notifies again when it changes, so a long outage does not alert every run."""
    if not failed:
        return ''
    lines = (f'{group}|{target}|' + re.sub(r'[0-9.]+s\b|\d+', '#', detail) for group, target, _, detail in failed)
    return hashlib.sha1('\n'.join(sorted(lines)).encode()).hexdigest()[:12]


def build_report(results, failed):
    lines = [f'## Site monitor: {"FAILED" if failed else "all good"}', '',
             f'{len(results) - len(failed)} of {len(results)} checks passed. '
             f'Run at {time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime())}.', '']
    if failed:
        lines += ['### Problems', '', '| Check | Target | Result |', '|---|---|---|']
        lines += [f'| {group} | {target} | {detail} |' for group, target, _, detail in failed]
        lines += ['']
    lines += ['<details><summary>All checks</summary>', '', '| Check | Target | Result |', '|---|---|---|']
    lines += [f'| {group} | {target} | {"ok" if passed else "FAIL"} {detail} |' for group, target, passed, detail in results]
    lines += ['', '</details>']
    if failed:
        lines += ['', f'<!-- sig:{signature(failed)} -->']
    return '\n'.join(lines) + '\n'


def main():
    results, links = check_pages()
    already_checked = {target for _, target, _, _ in results} | {SITE}
    for url in sorted({without_fragment(link) for link in links} - already_checked):
        result = check_link(url)
        if result:
            results.append(result)

    if os.environ.get('SIMULATE_FAILURE', '').lower() in ('1', 'true', 'yes'):
        results.append(('Test', 'SIMULATE_FAILURE', False, 'simulated failure to test the alert'))

    failed = [result for result in results if not result[2]]
    report = build_report(results, failed)
    with open('monitor-report.md', 'w', encoding='utf-8') as file:
        file.write(report)
    with open('monitor-sig.txt', 'w', encoding='utf-8') as file:
        file.write(signature(failed))
    print(report)
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main())
