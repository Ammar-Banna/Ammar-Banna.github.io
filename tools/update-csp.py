#!/usr/bin/env python3
"""Refresh the sha256 hashes in each page's Content-Security-Policy <meta>.

The policy allows inline <script>/<style> blocks only by hash. After editing
an inline block (for example the theme/language script at the top of <head>):

    python3 tools/update-csp.py            update the pages
    python3 tools/update-csp.py --check    only report; exits 1 on a mismatch
"""
import base64
import hashlib
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
POLICY = re.compile(r'(?<=<meta http-equiv="Content-Security-Policy" content=")[^"]*')


def hashes(html, tag):
    """The CSP sources for every inline <tag> block, each with a leading space."""
    blocks = re.findall(rf'<{tag}>(.*?)</{tag}>', html, re.S)
    digests = (hashlib.sha256(block.encode('utf-8')).digest() for block in blocks)
    return ''.join(f" 'sha256-{base64.b64encode(digest).decode()}'" for digest in digests)


def with_current_hashes(policy, html):
    for tag, directive in (('script', 'script-src'), ('style', 'style-src')):
        policy = re.sub(rf"{directive} 'self'[^;]*", f"{directive} 'self'{hashes(html, tag)}", policy)
    return policy


def main(check_only):
    failed = False
    for page in sorted(ROOT.glob('*.html')):
        html = page.read_text(encoding='utf-8')
        found = POLICY.search(html)
        if not found:
            print(f'{page.name}: no CSP meta')
            failed = True
            continue

        policy = with_current_hashes(found.group(), html)
        if policy == found.group():
            print(f'{page.name}: ok')
        elif check_only:
            print(f'{page.name}: hashes out of date')
            failed = True
        else:
            page.write_text(html[:found.start()] + policy + html[found.end():], encoding='utf-8')
            print(f'{page.name}: hashes updated')
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main('--check' in sys.argv))
