#!/usr/bin/env python3
"""Checks the files that have to agree with each other (needs Node to read the texts).

  - both languages have the same texts, every one is used and none is missing
  - the English text written in the pages equals the one in js/translations.js
  - every local file and icon that a page or script mentions exists

Run:  python3 tools/check-site.py      exits 1 and lists the problems, if any
"""
import json
import pathlib
import re
import subprocess
import sys
from html import unescape
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = sorted(ROOT.glob('*.html'))
TRANSLATIONS = ROOT / 'js/translations.js'
SCRIPT = ROOT / 'js/main.js'
VOID_TAGS = {'img', 'meta', 'link', 'br', 'input'}
# Texts that main.js reads by name instead of through a data-i18n attribute
READ_BY_NAME = re.compile(r'dir|title_\w+|menuCloseAria')


def load_translations():
    code = TRANSLATIONS.read_text(encoding='utf-8') + '\nconsole.log(JSON.stringify(translations))'
    return json.loads(subprocess.run(['node', '-'], input=code, capture_output=True,
                                     check=True, encoding='utf-8').stdout)


def normalise(markup):
    """Line breaks and spaces between tags do not count as a difference."""
    markup = re.sub(r'\s+', ' ', unescape(markup))
    return re.sub(r' ?(</?li>) ?', r'\1', markup).strip()


class PageReader(HTMLParser):
    """Collects (attribute, key, English fallback) for each translated element."""

    def __init__(self, source):
        super().__init__(convert_charrefs=False)
        self.fallbacks = []
        self.source = source
        self.line_starts = [0] + [m.end() for m in re.finditer('\n', source)]
        self.open_tags = []   # (attributes, where the content starts)
        self.feed(source)

    def position(self):
        line, column = self.getpos()
        return self.line_starts[line - 1] + column

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for name, target in (('data-i18n-alt', 'alt'), ('data-i18n-aria', 'aria-label'), ('data-i18n-title', 'title')):
            if name in attrs:
                self.fallbacks.append((name, attrs[name], attrs.get(target)))
        if tag not in VOID_TAGS:
            self.open_tags.append((attrs, self.position() + len(self.get_starttag_text())))

    def handle_startendtag(self, tag, attrs):
        pass

    def handle_endtag(self, tag):
        attrs, start = self.open_tags.pop()
        content = self.source[start:self.position()]
        for name in ('data-i18n', 'data-i18n-html', 'data-i18n-tags'):
            if name in attrs:
                self.fallbacks.append((name, attrs[name], content))


def fallback_matches(name, fallback, text):
    if name == 'data-i18n-tags':
        return re.findall(r'<span class="tag">(.*?)</span>', fallback) == text
    return normalise(fallback) == normalise(text)


def check_texts(texts):
    english, arabic = texts['en'], texts['ar']
    for key in sorted(english.keys() ^ arabic.keys()):
        yield f'translations.js: "{key}" exists in one language only'

    used = {key for key in english if READ_BY_NAME.fullmatch(key)}
    script = SCRIPT.read_text(encoding='utf-8')
    used |= set(re.findall(r'data-i18n(?:-\w+)?="(\w+)"', script)) | set(re.findall(r"key: '(\w+)'", script))

    for page in PAGES:
        for name, key, fallback in PageReader(page.read_text(encoding='utf-8')).fallbacks:
            used.add(key)
            if key not in english:
                yield f'{page.name}: unknown text "{key}"'
            # An empty element is filled by the script only (the image error message)
            elif fallback and not fallback_matches(name, fallback, english[key]):
                yield f'{page.name}: "{key}" differs from translations.js'

    for key in sorted(english.keys() - used):
        yield f'translations.js: "{key}" is not used'


def check_files():
    icons = set(re.findall(r'id="i-([\w-]+)"', (ROOT / 'assets/icons.svg').read_text(encoding='utf-8')))
    for source in [*PAGES, SCRIPT, *ROOT.glob('css/*.css')]:
        text = source.read_text(encoding='utf-8')
        base = source.parent if source.suffix == '.css' else ROOT
        paths = re.findall(r'(?:href|src|data-[\w-]+)="([\w./-]+\.\w{2,5})(?:#[\w-]*)?"', text)
        paths += re.findall(r'url\(["\']?([\w./-]+)["\']?\)', text)
        for path in sorted(set(paths)):
            target = ROOT / path.lstrip('/') if path.startswith('/') else base / path
            if not target.is_file():
                yield f'{source.name}: missing file {path}'
        named = re.findall(r'icons\.svg#i-([\w-]+)"', text) + re.findall(r"\bicon\('([\w-]+)'", text)
        for name in sorted(set(named) - icons):
            yield f'{source.name}: missing icon {name}'


def main():
    problems = [*check_texts(load_translations()), *check_files()]
    print('\n'.join(problems) if problems else 'Texts, files and icons: ok')
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
