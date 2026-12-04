#!/usr/bin/env python3
"""Make the Joomla ingredient import CSV: the latest Joomla ingredient export with Price AUD = the artifact cost.

  python3 au-project/pipeline/ingredient_list.py --out ingredient-list-au_NN.csv [--export <export.csv>]

Same file format as the export; only the Price AUD column changes. Rows whose SKU is not 'ING-<id>' are left out,
because the importer rejects them ("SKU 'ING-000303' must be in format 'ING-303'"); their price changes are printed:
enter those by hand in Joomla.
"""
import argparse
import csv
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import config as C                      # noqa: E402
import lib                              # noqa: E402


def build(export_path, out_path):
    cat = lib.Catalog(ingredient_list=export_path)
    cost = {}
    for r in cat.art:
        for c in (r['key'], r['netsuite_v5']):
            if c and c.startswith('ING-') and r['cost'] and float(r['cost']) and c not in cost:
                cost[c] = round(float(r['cost']), 4)
    raw = open(export_path, encoding='utf-8', newline='').read()
    nl = '\r\n' if '\r\n' in raw else '\n'
    lines = raw.split(nl)
    out, changed, manual = [lines[0]], [], []
    for line in lines[1:]:
        if not line:
            out.append(line)
            continue
        r = next(csv.reader([line]))
        new = cost.get(r[1])
        differs = new is not None and abs(new - float(r[8])) > 0.00005
        if not re.fullmatch(r'ING-%s(-.*)?' % re.escape(r[0]), r[1]):
            if differs:
                manual.append((r[0], r[1], r[4], r[8], f'{new:.4f}'))
            continue
        if differs:
            m = re.match(r'^(.*),([^,]*),([^,]*)$', line)
            assert m and m.group(2) == r[8], line
            line = f'{m.group(1)},{new:.4f},{m.group(3)}'
            changed.append((r[1], r[4], r[8], f'{new:.4f}'))
        out.append(line)
    open(out_path, 'w', encoding='utf-8', newline='').write(nl.join(out))
    return changed, manual


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--export', default=str(C.INGREDIENT_LIST))
    ap.add_argument('--out', required=True)
    a = ap.parse_args()
    changed, manual = build(a.export, a.out)
    print('price changes in the file:', len(changed))
    for c in changed:
        print('  ', *c)
    print('enter by hand (the importer rejects these SKUs):', len(manual))
    for m in manual:
        print('  ', *m)
