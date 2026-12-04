#!/usr/bin/env python3
"""Set Status from the 'AU product images' list and write the status report.

  python3 au-project/pipeline/status_from_list.py --base <Joomla_vNN.xlsx> --out <Joomla_vMM.xlsx> [--split] [--report <xlsx>]

Rule (T, 3 Dec 2026): a product in the list -> Y; verdict 'Retired' -> N; SKUs of inputs/keep-n.csv -> N;
a product NOT in the list keeps its status (the report lists them for a decision). SKU match ignores letter case.
Only Status changes.
"""
import argparse
import sys
from pathlib import Path

import openpyxl
from openpyxl.styles import Font, PatternFill

sys.path.insert(0, str(Path(__file__).resolve().parent))
import config as C                      # noqa: E402
import lib                              # noqa: E402
import joomla_xml_writer as W           # noqa: E402
from build_joomla import write          # noqa: E402


def apply(base_path, list_path=C.IMAGES_LIST, keep_n=C.KEEP_N):
    lst = {r['sku'].upper(): r for r in lib.read_csv(list_path)}
    keep = {r['sku']: r['reason'] for r in lib.read_csv(keep_n)}
    P = W.read_products(str(base_path))
    changes, kept_n, not_in = [], [], []
    for p in P:
        k, old = str(p['sku']).upper(), p['status']
        if k in lst:
            v = lst[k]['verdict']
            if v == 'Retired':
                new = 'N'
                kept_n.append((p['sku'], p['name'], lst[k]['tab'], v, old, 'Verdict Retired in the list'))
            elif p['sku'] in keep:
                new = 'N'
                kept_n.append((p['sku'], p['name'], lst[k]['tab'], v, old, keep[p['sku']]))
            else:
                new = 'Y'
        else:
            new = 'N' if p['sku'] in keep else old
            not_in.append((p['sku'], p['name'], new))
        if new != old:
            changes.append((p['sku'], p['name'], old, new))
            p['status'] = new
    in_file = {str(p['sku']).upper() for p in P}
    list_only = [(r['sku'], r['product'], r['tab'], r['season'], r['verdict'], r['live_on'])
                 for r in lst.values() if r['sku'].upper() not in in_file]
    return P, changes, kept_n, not_in, list_only


def report(path, changes, kept_n, not_in, list_only):
    wb = openpyxl.Workbook()
    wb.remove(wb.active)
    bold, yellow = Font(name='Arial', bold=True), PatternFill('solid', fgColor='FFF2CC')

    def sheet(title, hdr, rows, widths):
        ws = wb.create_sheet(title)
        ws.append(hdr)
        for c in ws[1]:
            c.font = bold
        for r in rows:
            ws.append(list(r))
        for i, w in enumerate(widths):
            ws.column_dimensions[chr(65 + i)].width = w
        ws.freeze_panes = 'A2'
        ws.auto_filter.ref = ws.dimensions
        return ws

    ws = sheet('Not in the list', ['SKU', 'Name (Joomla)', 'Status'], sorted(not_in, key=lambda r: (r[2] != 'Y', str(r[0]))), [20, 52, 10])
    for row in ws.iter_rows(min_row=2):
        if row[2].value == 'Y':
            for c in row:
                c.fill = yellow
    sheet('In the list, not in Joomla', ['SKU', 'Product', 'List tab', 'Season', 'Verdict', 'Live on'], list_only, [16, 60, 14, 11, 11, 50])
    sheet('In the list, kept N', ['SKU', 'Name (Joomla)', 'List tab', 'Verdict', 'Status before', 'Why N'], kept_n, [16, 46, 14, 11, 13, 60])
    sheet('Status changes', ['SKU', 'Name (Joomla)', 'Before', 'After'], changes, [18, 52, 10, 10])
    wb.save(path)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--base', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--split', action='store_true')
    ap.add_argument('--report')
    a = ap.parse_args()
    P, changes, kept_n, not_in, list_only = apply(a.base)
    for f in write(P, a.out, a.split):
        print('wrote', f)
    if a.report:
        report(a.report, changes, kept_n, not_in, list_only)
        print('wrote', a.report)
    print(f"status changes {len(changes)} | kept N {len(kept_n)} | not in the list {len(not_in)} "
          f"(Y {sum(1 for r in not_in if r[2] == 'Y')}) | in the list, not in Joomla {len(list_only)}")
