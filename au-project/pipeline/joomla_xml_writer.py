#!/usr/bin/env python3
"""Write, clone and check a Joomla 'Products List' workbook in the EXACT file format of Joomla's own export.

Why: on 1 Dec 2026 the Joomla importer did not identify import files that were saved with openpyxl (3.1.x writes inline
strings, no sharedStrings.xml, sparse rows and its own container parts). A file written by this script is byte-identical
to a Joomla export when it holds the same data (golden test on the 24 Nov and 26 Nov 2026 exports).

Use from a build script (no openpyxl needed to write):
    sys.path.insert(0, '<skill>/scripts'); import joomla_xml_writer as W
    W.write(products, '/mnt/user-data/outputs/Joomla_AU-Topic_vN.xlsx', template_export_xlsx)
products = [ {sku, name, desc, status, discount, cats,
              sizes: [ (size, price, ingredient_price, [(ingredient_sku, ingredient_name, quantity), ...]), ... ]}, ... ]
  - 4 sizes per product, in the order of the export (Petite, Standard, Deluxe, Supersize).
  - a size with no ingredient = an empty list (it is still ONE row, with size, price and ingredient price).
  - keep the python type of every value as read from the export (an ingredient called 18 is a number there).
  - empty cells = None (or '').
template_export_xlsx = the export file as Joomla downloaded it (the newest one). Its container parts are copied.

Command line (python3 -I joomla_xml_writer.py ...):
    golden <export.xlsx>                 re-create the export and compare every part byte for byte (must be IDENTICAL)
    check  <import.xlsx> <export.xlsx>   format checks of an import file against an export (must be all OK)
    clone  <export.xlsx> <out.xlsx>      re-write an export (used by golden)
"""
import sys, re, zipfile, datetime, collections, argparse, io
from xml.sax.saxutils import escape

COLS = 'ABCDEFGHIJKL'
HEADER = ['Product SKU', 'Name', 'Description', 'Status', 'Discount', 'Size', 'Price', 'Ingredient Price',
          'Ingredient SKU', 'Ingredient Name', 'Quantity', 'Categories']
# zip entries, in the order of the export
ORDER = ['[Content_Types].xml', '_rels/.rels', 'xl/_rels/workbook.xml.rels', 'docProps/app.xml', 'docProps/core.xml',
         'xl/theme/theme1.xml', 'xl/sharedStrings.xml', 'xl/styles.xml', 'xl/workbook.xml',
         'xl/worksheets/sheet1.xml', 'xl/worksheets/_rels/sheet1.xml.rels']
GENERATED = ('xl/sharedStrings.xml', 'xl/worksheets/sheet1.xml', 'docProps/core.xml')


def fmt(v):
    """number text of the export: 16 significant digits (70.06999999999999), integers without a decimal point"""
    if isinstance(v, bool):
        return '1' if v else '0'
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v != v or v in (float('inf'), float('-inf')):
            raise ValueError('not a finite number: %r' % v)
        return '%.16g' % v
    return str(v)


def esc(s):
    """the export escapes & < > and the double quote; apostrophes, non-ASCII and newlines stay raw"""
    return escape(str(s), {'"': '&quot;'}).replace('\r', '&#13;')


def read_products(path):
    """parse an export / import file (openpyxl, read only) into the products structure above"""
    import openpyxl
    ws = openpyxl.load_workbook(path, read_only=True).worksheets[0]
    it = ws.iter_rows(values_only=True)
    hdr = next(it)
    if list(hdr)[:12] != HEADER:
        raise ValueError('unexpected header row: %r' % (hdr,))
    products, cur, csz = [], None, None
    for r in it:
        if r[0] not in (None, ''):
            cur = dict(sku=r[0], name=r[1], desc=r[2], status=r[3], discount=r[4], cats=r[11], sizes=[])
            products.append(cur)
        if r[5] not in (None, ''):
            csz = [r[5], r[6], r[7], []]
            cur['sizes'].append(csz)
        if r[8] not in (None, ''):
            csz[3].append((r[8], r[9], r[10]))
    for p in products:
        p['sizes'] = [tuple(s) for s in p['sizes']]
    return products


def build(products, template_sheet_xml):
    """-> (sheet1.xml text, sharedStrings.xml text, last row, number of shared strings)"""
    sst, sst_list = {}, []

    def S(v):
        i = sst.get(v)
        if i is None:
            i = len(sst_list); sst[v] = i; sst_list.append(v)
        return i

    def cell(col, r, val, style):
        s = ' s="1"' if style else ''
        if val is None or val == '':
            return '<c r="%s%d"%s/>' % (col, r, s)
        if isinstance(val, str):
            return '<c r="%s%d"%s t="s"><v>%d</v></c>' % (col, r, s, S(val))
        return '<c r="%s%d"%s><v>%s</v></c>' % (col, r, s, fmt(val))

    out = ['<row r="1" spans="1:12">' + ''.join('<c r="%s1" t="s"><v>%d</v></c>' % (c, S(h)) for c, h in zip(COLS, HEADER)) + '</row>']
    merges = []
    r, last_first = 2, 2
    for p in products:
        if not p['sku'] or not p['sizes']:
            raise ValueError('a product needs a SKU and at least one size: %r' % (p.get('sku'),))
        first = r; last_first = first
        for si, (sz, price, h, rows) in enumerate(p['sizes']):
            n = max(1, len(rows)); g = r          # a size without ingredient is ONE row
            for i in range(n):
                vals = [None] * 12; styles = [False] * 12
                if si == 0 and i == 0:
                    vals[0], vals[1], vals[2], vals[3], vals[4], vals[11] = p['sku'], p['name'], p['desc'], p['status'], p['discount'], p['cats']
                    for c in (0, 1, 2, 3, 4, 11): styles[c] = True
                if i == 0:
                    vals[5], vals[6], vals[7] = sz, price, h
                    for c in (5, 6, 7): styles[c] = True
                if rows:
                    k, nm, q = rows[i]
                    if k in (None, ''):
                        raise ValueError('an ingredient row without SKU in %s %s' % (p['sku'], sz))
                    vals[8], vals[9], vals[10] = k, nm, q
                out.append('<row r="%d" spans="1:12">' % r + ''.join(cell(COLS[c], r, vals[c], styles[c]) for c in range(12)) + '</row>')
                r += 1
            # merges of a size group, also a group of one row (written H118:H118): H, F, G
            merges.append('<mergeCell ref="H%d:H%d"/><mergeCell ref="F%d:F%d"/><mergeCell ref="G%d:G%d"/>' % (g, r - 1, g, r - 1, g, r - 1))
        merges.append(''.join('<mergeCell ref="%s%d:%s%d"/>' % (c, first, c, r - 1) for c in 'ABCDEL'))
    last_row = r - 1
    x = template_sheet_xml
    i1 = x.index('<sheetData>'); head = x[:i1]
    head = re.sub(r'<dimension ref="[^"]*"/>', '<dimension ref="A1:L%d"/>' % last_row, head)
    head = re.sub(r'<selection activeCell="[^"]*" sqref="[^"]*"/>', '<selection activeCell="L%d" sqref="L%d"/>' % (last_first, last_first), head)
    i2 = x.index('</sheetData>'); i3 = x.index('<mergeCells>'); i4 = x.index('</mergeCells>') + len('</mergeCells>')
    sheet = head + '<sheetData>' + ''.join(out) + '</sheetData>' + x[i2 + len('</sheetData>'):i3] + '<mergeCells>' + ''.join(merges) + '</mergeCells>' + x[i4:]
    sst_xml = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" uniqueCount="%d">' % len(sst_list)
               + ''.join(('<si><t xml:space="preserve">%s</t></si>' if s != s.strip() else '<si><t>%s</t></si>') % esc(s) for s in sst_list) + '</sst>')
    return sheet, sst_xml, last_row, len(sst_list)


def write(products, out_path, template_xlsx, now=None):
    """write the import file; the container parts (styles, theme, workbook, rels, app) are copied from the template export"""
    zr = zipfile.ZipFile(template_xlsx)
    if zr.namelist() != ORDER:
        raise ValueError('the template is not a file as Joomla downloaded it (zip entries differ): %r' % zr.namelist())
    sheet, sst_xml, last_row, nsst = build(products, zr.read('xl/worksheets/sheet1.xml').decode('utf-8'))
    now = now or datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0, tzinfo=None)
    stamp = now.strftime('%Y-%m-%dT%H:%M:%S') + '+00:00'
    core = zr.read('docProps/core.xml').decode('utf-8')
    core = re.sub(r'(<dcterms:created[^>]*>)[^<]*(</dcterms:created>)', r'\g<1>' + stamp + r'\g<2>', core)
    core = re.sub(r'(<dcterms:modified[^>]*>)[^<]*(</dcterms:modified>)', r'\g<1>' + stamp + r'\g<2>', core)
    parts = {n: zr.read(n) for n in ORDER if n not in GENERATED}
    parts['docProps/core.xml'] = core.encode('utf-8'); parts['xl/sharedStrings.xml'] = sst_xml.encode('utf-8'); parts['xl/worksheets/sheet1.xml'] = sheet.encode('utf-8')
    with zipfile.ZipFile(out_path, 'w', zipfile.ZIP_DEFLATED) as z:
        for n in ORDER:
            zi = zipfile.ZipInfo(n, date_time=(now.year, now.month, now.day, now.hour, now.minute, now.second))
            zi.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(zi, parts[n])
    return last_row, nsst


def _norm_core(b):
    return re.sub(rb'(<dcterms:(?:created|modified)[^>]*>)[^<]*(</dcterms:)', rb'\1T\2', b)


def golden(export_path, out_path=None):
    """re-create the export with this writer; every part must be byte-identical (core.xml: the two time stamps excepted)"""
    out_path = out_path or export_path + '.golden.xlsx'
    products = read_products(export_path)
    write(products, out_path, export_path)
    a, b = zipfile.ZipFile(export_path), zipfile.ZipFile(out_path)
    ok = a.namelist() == b.namelist()
    print('products read: %d | zip entries equal: %s' % (len(products), ok))
    for n in a.namelist():
        x, y = a.read(n), b.read(n)
        same = (_norm_core(x) == _norm_core(y)) if n == 'docProps/core.xml' else x == y
        ok = ok and same
        print('  %-40s %9d bytes  %s' % (n, len(x), 'IDENTICAL' if same else 'DIFFERENT'))
    print('GOLDEN TEST:', 'PASSED' if ok else 'FAILED: the writer or the template export is not in the Joomla format')
    return ok


def check(path, template_xlsx):
    """format checks of an import file against a Joomla export; prints one line per check"""
    a, b = zipfile.ZipFile(template_xlsx), zipfile.ZipFile(path)
    res = []

    def rep(name, ok, extra=''):
        res.append(ok); print('  %-4s %s%s' % ('OK' if ok else 'FAIL', name, (' | ' + extra) if extra else ''))
    rep('zip entries: same names, same order as the export', a.namelist() == b.namelist())
    static = [n for n in ORDER if n not in GENERATED]
    rep('container parts identical to the export (content types, rels, app, theme, styles, workbook)', all(a.read(n) == b.read(n) for n in static if n in a.namelist() and n in b.namelist()))
    x = b.read('xl/worksheets/sheet1.xml').decode('utf-8'); r = a.read('xl/worksheets/sheet1.xml').decode('utf-8')
    strip = lambda t: re.sub(r'<dimension[^>]*/>|<selection[^>]*/>', '', t[:t.index('<sheetData>')])
    rep('worksheet head equal to the export (dimension and selection excepted)', strip(x) == strip(r))
    tail = lambda t: re.sub(r'<mergeCells>.*?</mergeCells>', '', t[t.index('</sheetData>'):], flags=re.S)
    rep('worksheet tail equal to the export (protection, print options, page setup, header/footer)', tail(x) == tail(r))
    rep('no inline strings', 'inlineStr' not in x)
    rows = re.findall(r'<row r="(\d+)" spans="1:12">(.*?)</row>', x, flags=re.S)
    rep('every row has spans="1:12" and exactly 12 cells (empty cells are written)', len(rows) == x.count('<row ') and all(len(re.findall(r'<c r="', c)) == 12 for _, c in rows), '%d rows' % len(rows))
    pats = collections.Counter(re.sub(r'r="[A-Z]+\d+"', 'r=REF', m) for m in re.findall(r'<c ([^>]*?)/?>', x))
    rep('cell attribute patterns only r / r+t / r+s / r+s+t', set(pats) <= {'r=REF', 'r=REF t="s"', 'r=REF s="1"', 'r=REF s="1" t="s"'}, str(dict(pats)))
    bad_num = [v for v in re.findall(r'<c r="[A-Z]+\d+"(?: s="1")?><v>([^<]*)</v></c>', x) if '%.16g' % float(v) != v]
    rep('number text = 16 significant digits (like the export)', not bad_num, str(bad_num[:3]))
    sst = b.read('xl/sharedStrings.xml').decode('utf-8') if 'xl/sharedStrings.xml' in b.namelist() else ''
    n_si = sst.count('<si>')
    used = [int(v) for v in re.findall(r't="s"><v>(\d+)</v>', x)]
    m = re.search(r'<sst [^>]*uniqueCount="(\d+)"', sst)
    rep('shared strings: uniqueCount = number of strings, no count attribute, no unused string, indexes in range',
        bool(m) and bool(used) and int(m.group(1)) == n_si and ' count=' not in sst[:200] and len(set(used)) == n_si and max(used) < n_si, '%d strings' % n_si)
    refs = re.findall(r'<mergeCell ref="([A-Z]+)(\d+):([A-Z]+)(\d+)"/>', x)
    first_rows = [int(rn) for rn, c in rows if re.match(r'<c r="A\d+" s="1"', c)]
    nprod = len(first_rows)
    rep('merged ranges: 18 per product, no count attribute', len(refs) == 18 * nprod and '<mergeCells>' in x, '%d products, %d ranges' % (nprod, len(refs)))
    cols = [m_[0] for m_ in refs]
    rep('merge order as the export (H, F, G for each of the 4 sizes, then A, B, C, D, E, L)', all(cols[i:i + 18] == ['H', 'F', 'G'] * 4 + list('ABCDEL') for i in range(0, len(cols), 18)))
    anchors = {'%s%s' % (m_[0], m_[1]) for m_ in refs}
    styled = set(re.findall(r'<c r="([A-Z]+\d+)" s="1"', x))
    rep('style s="1" only on the first cell of a merged range', styled == anchors)
    print('FORMAT CHECK:', 'PASSED' if all(res) else 'FAILED')
    return all(res)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest='cmd', required=True)
    g = sp.add_parser('golden'); g.add_argument('export')
    c = sp.add_parser('check'); c.add_argument('file'); c.add_argument('export')
    k = sp.add_parser('clone'); k.add_argument('export'); k.add_argument('out')
    a = ap.parse_args()
    if a.cmd == 'golden':
        sys.exit(0 if golden(a.export) else 1)
    if a.cmd == 'check':
        sys.exit(0 if check(a.file, a.export) else 1)
    if a.cmd == 'clone':
        print(write(read_products(a.export), a.out, a.export))


if __name__ == '__main__':
    main()
