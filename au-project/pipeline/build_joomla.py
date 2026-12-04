#!/usr/bin/env python3
"""Build the Joomla import file (Products List, export format) from the master and a base Joomla file.

  python3 au-project/pipeline/build_joomla.py --master <master.xlsx> --base <Joomla_vNN.xlsx> --out <Joomla_vMM.xlsx> [--split]

What it does, per product of the base file (the base gives columns A-E and L and the Status):
  - recipes = the master recipe of each size (codes from the Joomla ingredient list);
    a size with no master recipe gets every quantity 0 and price 0; a product that is not in the master keeps its recipe;
  - Ingredient Price (H) = sum of artifact cost x quantity;
  - Price (G) = cost x 5.5 / 4.95 / 4.675 (Roses Everywhere x4 / 3.6 / 3.4), round up to x4.95 / x9.95,
    then the A$5 ladder Standard -> Deluxe -> Supersize; add-ons keep their price; VC-01 = A$20;
  - SKUs in inputs/keep-n.csv get Status N;
  - --split also writes <out>a.xlsx and <out>b.xlsx (first half / second half of the products).
"""
import argparse
import collections
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import config as C                      # noqa: E402
import lib                              # noqa: E402
import joomla_xml_writer as W           # noqa: E402


def build(master_path, base_path, keep_n=C.KEEP_N, catalog=None):
    cat = catalog or lib.Catalog()
    M = lib.load_master(master_path)
    keep = {r['sku'] for r in lib.read_csv(keep_n)} if keep_n else set()
    products = W.read_products(str(base_path))
    log = collections.defaultdict(list)
    for p in products:
        s = p['sku']
        m = M.get(s)
        addon = lib.is_addon(s, M)
        old = {sz: (pr, h, rows) for sz, pr, h, rows in p['sizes']}
        new = []
        for sz, pr, h, rows in p['sizes']:
            if m:
                t = lib.target_recipe(cat, m['rec'][C.SIZES.index(sz)])
            else:
                t = collections.OrderedDict((c, q) for c, n, q in rows if q)
            out, seen = [], set()
            for c, n, q in rows:                       # keep the export's rows and order
                if c in seen:
                    continue
                if c not in cat.au:
                    if t.get(c):
                        raise SystemExit(f'{s} {sz}: code {c} is not in the Joomla ingredient list')
                    continue
                seen.add(c)
                out.append((c, cat.name(c), t.get(c, 0)))
            for c, q in t.items():                     # new ingredients at the end of the size
                if c not in seen:
                    out.append((c, cat.name(c), q))
                    seen.add(c)
            cost = sum(cat.unit_cost(c) * q for c, q in t.items() if q)
            if not any(t.values()):
                price, hh = 0, 0
            elif s in C.FIXED_PRICES and sz == C.FIXED_PRICES[s][0]:
                price, hh = C.FIXED_PRICES[s][1], round(cost, 2)
            elif addon and pr and pr > 0:
                price, hh = pr, round(cost, 2)
            else:
                price, hh = lib.rule_price(cost, sz, bool(m and m['roses_everywhere'])), round(cost, 2)
            new.append([sz, price, hh, out])
        pr = {x[0]: x[1] for x in new}
        if not addon and s not in C.FIXED_PRICES:
            for a, b in (('Standard', 'Deluxe'), ('Deluxe', 'Supersize')):
                if pr.get(a) and pr.get(b) and pr[b] < pr[a] + C.LADDER_STEP:
                    pr[b] = lib.up95(pr[a] + C.LADDER_STEP)
        p['sizes'] = [(x[0], pr[x[0]], x[2], x[3]) for x in new]
        if s in keep and p['status'] != 'N':
            p['status'] = 'N'
            log['status'].append(s)
        for sz, price, hh, out in p['sizes']:
            o = old[sz]
            if abs((o[0] or 0) - price) > 0.001:
                log['price'].append((s, p['status'], sz, o[0], price))
            if {c: q for c, n, q in o[2] if q} != {c: q for c, n, q in out if q}:
                log['recipe'].append((s, p['status'], sz))
    return products, log


def write(products, out, split=False, template=C.JOOMLA_TEMPLATE):
    out = Path(out)
    W.write(products, str(out), str(template))
    files = [out]
    if split:
        h = len(products) // 2
        for tag, part in (('a', products[:h]), ('b', products[h:])):
            f = out.with_name(out.stem + tag + out.suffix)
            W.write(part, str(f), str(template))
            files.append(f)
    return files


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--master', required=True)
    ap.add_argument('--base', required=True, help='Joomla file that gives the products, columns A-E/L and Status')
    ap.add_argument('--out', required=True)
    ap.add_argument('--split', action='store_true', help='also write <out>a.xlsx and <out>b.xlsx')
    a = ap.parse_args()
    products, log = build(a.master, a.base)
    files = write(products, a.out, a.split)
    live = sum(1 for x in log['price'] if x[1] == 'Y')
    print(f"products {len(products)} | price changes {len(log['price'])} (live {live}) | recipe changes "
          f"{len(log['recipe'])} | set to N {len(log['status'])}")
    for f in files:
        print('wrote', f)
