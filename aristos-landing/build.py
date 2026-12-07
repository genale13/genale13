#!/usr/bin/env python3
"""Build the 2 Aristos Soluciones landing pages.

    python3 build.py

Reads src/ (config.json, pages, partials, styles.css, app.js, icons.json, assets)
and writes dist/, the folder you upload. Needs Python 3.8 or later, no packages.
It also writes preview/: 1 self-contained file per page, for a quick look or to send
by email. Do not upload preview/; upload dist/.

If the esbuild tool is installed (on the PATH, or ESBUILD=/path/to/esbuild),
the CSS and JavaScript are minified with it. If not, a built-in safe minifier is used.
"""
import base64
import gzip
import hashlib
import html
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'src'
DIST = ROOT / 'dist'
PREVIEW = ROOT / 'preview'
ASSET_DIR = 'lp-assets'          # every page asset lives in this one folder
IMAGES = ('logo-mark.svg', 'favicon.ico', 'apple-touch-icon.png')
TARGET = 'chrome90,edge90,firefox90,safari14'

PARTIAL = re.compile(r'\{\{>\s*([\w-]+)\s*\}\}')
IF_BLOCK = re.compile(r'\{\{#if\s+(!?)([\w.]+)\s*\}\}((?:(?!\{\{#if).)*?)\{\{/if\}\}', re.S)
ICON = re.compile(r'\{\{icon:([\w-]+)\}\}')
VAR = re.compile(r'\{\{\s*([\w.]+)\s*\}\}')
RAW = ('css', 'sprite', 'cfgjson')
ICON_TAG = '<svg class="i" aria-hidden="true" focusable="false"><use href="#i-{0}"/></svg>'


class BuildError(Exception):
    pass


def read(path):
    return Path(path).read_text(encoding='utf-8')


def write(path, text):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding='utf-8', newline='\n')


def short_hash(data):
    if isinstance(data, str):
        data = data.encode('utf-8')
    return hashlib.sha256(data).hexdigest()[:10]


def gz_size(text):
    return len(gzip.compress(text.encode('utf-8') if isinstance(text, str) else text, 9))


# ---------- Minifiers ----------
def esbuild_path():
    exe = os.environ.get('ESBUILD') or shutil.which('esbuild')
    return exe if exe and Path(exe).exists() else None


def esbuild(code, loader):
    exe = esbuild_path()
    if not exe:
        return None
    run = subprocess.run([exe, '--minify', '--loader=' + loader, '--target=' + TARGET, '--charset=utf8', '--log-level=error'],
                         input=code.encode('utf-8'), capture_output=True, timeout=120)
    if run.returncode != 0:
        raise BuildError('esbuild failed on the ' + loader + ' file:\n' + run.stderr.decode('utf-8', 'replace'))
    return run.stdout.decode('utf-8').strip() + ('\n' if loader == 'js' else '')


def min_css(css):
    out = esbuild(css, 'css')
    if out is not None:
        return out
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    css = re.sub(r'\s+', ' ', css)
    css = re.sub(r'\s*([{};,])\s*', r'\1', css)
    return css.replace(';}', '}').strip()


def min_js(js):
    out = esbuild(js, 'js')
    if out is not None:
        return out
    lines, in_comment = [], False      # safe fallback: drop whole comment lines and indentation only
    for line in js.splitlines():
        t = line.strip()
        if in_comment:
            in_comment = '*/' not in t
            continue
        if t.startswith('/*'):
            in_comment = '*/' not in t
            continue
        if t and not t.startswith('//'):
            lines.append(t)
    return '\n'.join(lines) + '\n'


def tidy_html(text):
    return '\n'.join(line.strip() for line in text.splitlines() if line.strip()) + '\n'


# ---------- Template engine: {{> partial}}  {{#if key}}…{{/if}}  {{#if !key}}  {{icon:name}}  {{key.sub}} ----------
def lookup(ctx, key):
    cur = ctx
    for part in key.split('.'):
        if isinstance(cur, dict) and part in cur:
            cur = cur[part]
        else:
            raise KeyError(key)
    return cur


def truthy(ctx, key):
    try:
        value = lookup(ctx, key)
    except KeyError:
        return False
    return bool(value) and str(value).lower() not in ('false', '0')


def render(template, ctx, partials, used_icons, page_name):
    for _ in range(12):
        def include(m):
            name = m.group(1)
            if name not in partials:
                raise BuildError('{}: unknown partial "{}" (expected src/partials/{}.html)'.format(page_name, name, name))
            return partials[name]
        expanded = PARTIAL.sub(include, template)
        if expanded == template:
            break
        template = expanded
    while True:
        reduced = IF_BLOCK.sub(lambda m: m.group(3) if truthy(ctx, m.group(2)) != bool(m.group(1)) else '', template)
        if reduced == template:
            break
        template = reduced
    if '{{#if' in template or '{{/if}}' in template:
        raise BuildError(page_name + ': an {{#if}} block is not closed.')

    def icon(m):
        used_icons.add(m.group(1))
        return ICON_TAG.format(m.group(1))
    template = ICON.sub(icon, template)

    for key in RAW:
        template = template.replace('{{' + key + '}}', '\x00' + key + '\x00')

    def var(m):
        try:
            value = lookup(ctx, m.group(1))
        except KeyError:
            raise BuildError('{}: unknown value "{{{{{}}}}}". Check src/config.json.'.format(page_name, m.group(1)))
        if isinstance(value, (dict, list)):
            raise BuildError('{}: "{}" is a group, not a single value.'.format(page_name, m.group(1)))
        return html.escape(str(value), quote=True)
    for _ in range(3):                       # values can contain values, e.g. "${{price.monthly}}"
        replaced = VAR.sub(var, template)
        if replaced == template:
            break
        template = replaced
    if '{{' in template:
        raise BuildError(page_name + ': a {{ }} tag is not resolved: ' + template[template.index('{{'):][:60])
    return template


def sprite(icons, used):
    symbols = []
    for slug in sorted(used):
        if slug not in icons:
            raise BuildError('Unknown icon "{}". Names are in src/icons.json.'.format(slug))
        ic = icons[slug]
        body = '<g style="stroke:var(--i1)">' + ic['main'] + '</g>'
        if ic.get('accent'):
            body += '<g style="stroke:var(--i2)">' + ic['accent'] + '</g>'
        symbols.append('<symbol id="i-{}" viewBox="0 0 24 24">{}</symbol>'.format(slug, body))
    return ('<svg style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false">'
            + ''.join(symbols) + '</svg>')


def check_page(name, text):
    problems = []
    ids = re.findall(r'\sid="([^"]+)"', text)
    dupes = sorted({i for i in ids if ids.count(i) > 1})
    if dupes:
        problems.append('duplicate id: ' + ', '.join(dupes))
    for target in sorted(set(re.findall(r'href="#([^"]+)"', text))):
        if target not in ids:
            problems.append('link to a missing id: #' + target)
    for ref in re.findall(r'aria-(?:labelledby|describedby|controls)="([^"]+)"', text):
        for one in ref.split():
            if one not in ids:
                problems.append('ARIA reference to a missing id: ' + one)
    if problems:
        raise BuildError(name + ': ' + '; '.join(problems))


def placeholders(cfg):
    notes = []
    if not cfg.get('formspreeId') or 'YOUR_FORM_ID' in cfg['formspreeId']:
        notes.append('formspreeId is not set. The form and the chat run in PREVIEW mode and send nothing.')
    if re.search(r'555\D?01\d\d', cfg.get('phoneDisplay', '')) or '55501' in cfg.get('phone', ''):
        notes.append('phone and phoneDisplay are still the 555-01xx test number.')
    if cfg.get('privacyUrl') in ('', '/privacy'):
        notes.append('privacyUrl is "{}". Make sure your privacy policy is at this address.'.format(cfg.get('privacyUrl')))
    if not cfg.get('launchDeadline'):
        notes.append('launchDeadline is empty. Set the real end date of the launch price (recommended).')
    if not cfg.get('googleAdsId'):
        notes.append('googleAdsId is empty. No Google Ads conversion tracking loads (optional).')
    return notes


MIME = {'.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.png': 'image/png', '.webp': 'image/webp',
        '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.woff2': 'font/woff2'}


def data_uri(path):
    path = Path(path)
    return 'data:' + MIME[path.suffix.lower()] + ';base64,' + base64.b64encode(path.read_bytes()).decode('ascii')


def preview_page(text, app_js):
    """1 self-contained file (fonts, images and script inside) for a quick look. Not for upload."""
    a = DIST / ASSET_DIR
    text = re.sub(r'<link rel="(preload|apple-touch-icon)"[^>]*>\n?', '', text)
    text = re.sub(r'url\(' + ASSET_DIR + r'/fonts/([\w-]+\.woff2)\)', lambda m: 'url(' + data_uri(a / 'fonts' / m.group(1)) + ')', text)
    text = re.sub(ASSET_DIR + r'/img/([\w.-]+?)(\?v=\w+)?(?=")', lambda m: data_uri(a / 'img' / m.group(1)), text)
    text = re.sub(r'<script src="' + ASSET_DIR + r'/js/app\.js\?v=\w+" defer></script>\n?', '', text)
    text = text.replace('<!doctype html>', '<!doctype html>\n<!-- Preview copy for a quick look. To publish, upload the files in dist/. -->', 1)
    return text.replace('</body>', '<script>' + app_js.replace('</script', '<\\/script') + '</script>\n</body>', 1)


def clean(folder):
    if folder.exists():
        if folder.name not in ('dist', 'preview') or folder.parent != ROOT:
            raise BuildError('Refusing to clean an unexpected folder: ' + str(folder))
        shutil.rmtree(folder)


def open_permissions(folder):
    """Readable by the web server: 644 files, 755 folders (some uploads keep owner-only modes)."""
    for path in folder.rglob('*'):
        os.chmod(path, 0o755 if path.is_dir() else 0o644)


def headers_files():
    htaccess = """# Apache / cPanel: cache rules for the landing-page assets only (this folder).
# app.js and the logo are versioned by the build (?v=...), fonts never change.
AddType font/woff2 .woff2
<IfModule mod_headers.c>
  <FilesMatch "\\.(woff2|js)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(svg|png|ico)$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE application/javascript text/javascript image/svg+xml
</IfModule>
"""
    netlify = """# Netlify or Cloudflare Pages only. Other hosts ignore this file.
/*.html
  Cache-Control: public, max-age=300, must-revalidate
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
/lp-assets/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/lp-assets/js/*
  Cache-Control: public, max-age=31536000, immutable
/lp-assets/img/*
  Cache-Control: public, max-age=604800
"""
    return htaccess, netlify


def build():
    cfg = json.loads(read(SRC / 'config.json'))
    icons = json.loads(read(SRC / 'icons.json'))
    partials = {p.stem: read(p).rstrip('\n') for p in sorted((SRC / 'partials').glob('*.html'))}

    clean(DIST)
    clean(PREVIEW)
    assets = DIST / ASSET_DIR

    app_src = read(SRC / 'app.js')
    app_js = min_js(app_src)
    write(assets / 'js' / 'app.js', app_js)
    css = min_css(read(SRC / 'styles.css'))
    for font in sorted((SRC / 'assets' / 'fonts').glob('*.woff2')):
        (assets / 'fonts').mkdir(parents=True, exist_ok=True)
        shutil.copyfile(font, assets / 'fonts' / font.name)
    (assets / 'img').mkdir(parents=True, exist_ok=True)
    for name in IMAGES + ((cfg['teamPhoto'],) if cfg.get('teamPhoto') else ()):
        shutil.copyfile(SRC / 'assets' / 'img' / name, assets / 'img' / name)
    htaccess, netlify = headers_files()
    write(assets / '.htaccess', htaccess)
    write(DIST / '_headers', netlify)

    base = {k: v for k, v in cfg.items() if not k.startswith('_') and k != 'pages'}
    base['launchLabel'] = 'Launch price' + (' until ' + cfg['launchDeadline'] if cfg.get('launchDeadline') else '')
    base['hash'] = {'app': short_hash(app_js), 'logo': short_hash((SRC / 'assets' / 'img' / 'logo-mark.svg').read_bytes())}
    app_icons = set(re.findall(r"icon\('([\w-]+)'", app_src))

    report = []
    for page in cfg['pages']:
        name = page['file']
        ctx = dict(base, page=page)
        used = set(app_icons)
        text = render(read(SRC / 'pages' / page['template']), ctx, partials, used, name)
        public = {
            'intent': page['intent'], 'adGroup': page['adGroup'], 'subject': page['subject'],
            'phone': cfg['phone'], 'phoneDisplay': cfg['phoneDisplay'], 'callHours': cfg['callHours'],
            'formspreeId': cfg['formspreeId'], 'privacyUrl': cfg['privacyUrl'], 'bookingUrl': cfg['bookingUrl'],
            'adsId': cfg['googleAdsId'], 'labelLead': cfg['conversionLabelLead'], 'labelCall': cfg['conversionLabelCall'],
            'price': cfg['price'],
            'launchDeadline': cfg.get('launchDeadline', ''),
            'market': {k: cfg['market'][k] for k in ('exampleLow', 'exampleHigh', 'exampleSetup', 'exampleContract', 'sourceUrl')},
        }
        cfg_json = json.dumps(public, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
        text = tidy_html(text)
        text = (text.replace('\x00css\x00', css)
                    .replace('\x00sprite\x00', sprite(icons, used))
                    .replace('\x00cfgjson\x00', cfg_json))
        check_page(name, text)
        write(DIST / name, text)
        write(PREVIEW / name, preview_page(text, app_js))
        report.append((name, len(text.encode('utf-8')), gz_size(text)))
    open_permissions(DIST)
    open_permissions(PREVIEW)

    print('Built dist/ with ' + ('esbuild' if esbuild_path() else 'the built-in minifier') + ':')
    for name, raw, gz in report:
        print('  {:<36} {:>6.1f} KB  ({:.1f} KB gzip)'.format(name, raw / 1024, gz / 1024))
    print('  {:<36} {:>6.1f} KB  ({:.1f} KB gzip)'.format(ASSET_DIR + '/js/app.js', len(app_js.encode()) / 1024, gz_size(app_js) / 1024))
    print('Preview copies (1 file each, not for upload): preview/')
    notes = placeholders(cfg)
    if notes:
        print('\nBefore going live:')
        for n in notes:
            print('  - ' + n)


if __name__ == '__main__':
    try:
        build()
    except (BuildError, KeyError, FileNotFoundError, json.JSONDecodeError) as err:
        print('Build stopped: ' + str(err), file=sys.stderr)
        sys.exit(1)
