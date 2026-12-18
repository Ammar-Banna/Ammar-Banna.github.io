#!/usr/bin/env python3
"""Refresh the sha256 hashes in each page's Content-Security-Policy <meta>.

The policy allows inline <script>/<style> blocks only by hash. After editing
an inline block (for example the theme/language script at the top of <head>),
run:  python3 tools/update-csp.py   (or --check to only report mismatches)
"""
import base64, hashlib, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ['index.html', 'projects.html', 'skills.html', 'cv.html', '404.html']


def h(text):
    return "'sha256-" + base64.b64encode(hashlib.sha256(text.encode('utf-8')).digest()).decode() + "'"


def main(check):
    bad = 0
    for name in PAGES:
        path = ROOT / name
        s = path.read_text(encoding='utf-8')
        m = re.search(r'(<meta http-equiv="Content-Security-Policy" content=")([^"]*)(")', s)
        if not m:
            print(f'{name}: no CSP meta'); bad += 1; continue
        pol = m.group(2)
        scripts = ''.join(' ' + h(x) for x in re.findall(r'<script>(.*?)</script>', s, re.S))
        styles = ''.join(' ' + h(x) for x in re.findall(r'<style>(.*?)</style>', s, re.S))
        new = re.sub(r"script-src 'self'[^;]*", "script-src 'self'" + scripts, pol)
        new = re.sub(r"style-src 'self'[^;]*", "style-src 'self'" + styles, new)
        if new != pol:
            bad += 1
            print(f'{name}: hashes out of date' + ('' if check else ' -> updated'))
            if not check:
                path.write_text(s[:m.start(2)] + new + s[m.end(2):], encoding='utf-8')
        else:
            print(f'{name}: ok')
    return 1 if (bad and check) else 0


if __name__ == '__main__':
    sys.exit(main('--check' in sys.argv))
