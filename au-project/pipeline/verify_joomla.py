#!/usr/bin/env python3
"""Check a Joomla import file before upload. Prints ERRORS: none when it is ready.

  python3 au-project/pipeline/verify_joomla.py --master <master.xlsx> --file <Joomla_vNN.xlsx> --prev <previous Joomla file>

Checks: codes and names in the Joomla ingredient list; no discontinued code with a quantity; no duplicate code in a size;
no negative price; recipe <=> price; Ingredient Price = cost; recipes = master; prices = rule (+ ladder), add-ons keep the
price of --prev, VC-01 = A$20; SKUs of inputs/keep-n.csv are N; no Y product without a priced size; the file format.
Also lists the live products whose Petite costs as much as Standard or more (a recipe problem, not an error).
"""
import argparse
import collections
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import config as C                      # noqa: E402
import lib                              # noqa: E402
import joomla_xml_writer as W           # noqa: E402


def verify(master_path, file_path, prev_path, keep_n=C.KEEP_N):
    cat = lib.Catalog()
    M = lib.load_master(master_path)
    P = W.read_products(str(file_path))
    prev = {p['sku']: p for p in W.read_products(str(prev_path))}
    err, ex, petite = collections.Counter(), collections.defaultdict(list), []

    def E(k, x):
        err[k] += 1
        if len(ex[k]) < 5:
            ex[k].append(x)

    for p in P:
        s, pr = p['sku'], {}
        for sz, price, h, rows in p['sizes']:
            pr[sz] = price
            codes = [c for c, n, q in rows]
            if len(codes) != len(set(codes)):
                E('duplicate code in a size', (s, sz))
            for c, n, q in rows:
                if c not in cat.au:
                    E('code not in the Joomla list', (s, c))
                elif str(cat.au[c]['Name']) != str(n):
                    E('name differs from the Joomla list', (s, c, n))
                if q and c in C.DISCONTINUED:
                    E('discontinued code', (s, sz, c))
            has_q = any(q for c, n, q in rows)
            if price < 0:
                E('NEGATIVE price', (s, sz, price))
            if has_q and not price and s not in C.FREE_ZERO_PRICE:
                E('recipe but price 0', (s, sz))
            if price and not has_q:
                E('price but no recipe', (s, sz, price))
            cost = sum(cat.unit_cost(c) * q for c, n, q in rows if q)
            if abs(round(cost, 2) - h) > 0.005:
                E('Ingredient Price differs from cost', (s, sz, h, round(cost, 2)))
            if s in M:
                t = collections.Counter()
                for name, q in M[s]['rec'][C.SIZES.index(sz)]:
                    t[cat.code(name)] += q
                if dict(t) != {c: q for c, n, q in rows if q}:
                    E('recipe differs from the master', (s, sz))
        rule = {}
        for sz, price, h, rows in p['sizes']:
            cost = sum(cat.unit_cost(c) * q for c, n, q in rows if q)
            if cost > 0:
                rule[sz] = lib.rule_price(cost, sz, bool(s in M and M[s]['roses_everywhere']))
        if s in C.FIXED_PRICES:
            sz, val = C.FIXED_PRICES[s]
            if pr.get(sz) != val:
                E('fixed price', (s, pr))
        elif lib.is_addon(s, M):
            for sz in rule:
                o = [x for x in prev[s]['sizes'] if x[0] == sz][0][1] if s in prev else 0
                exp = o if o and o > 0 else rule[sz]
                if abs(pr[sz] - exp) > 0.001:
                    E('add-on price changed', (s, sz, o, pr[sz]))
        else:
            for a, b in (('Standard', 'Deluxe'), ('Deluxe', 'Supersize')):
                if rule.get(a) and rule.get(b) and rule[b] < rule[a] + C.LADDER_STEP:
                    rule[b] = lib.up95(rule[a] + C.LADDER_STEP)
            for sz in rule:
                if abs(pr[sz] - rule[sz]) > 0.001:
                    E('price differs from the rule', (s, sz, pr[sz], rule[sz]))
        if pr.get('Petite') and pr.get('Standard') and pr['Petite'] >= pr['Standard'] and p['status'] == 'Y':
            petite.append(s)
        if p['status'] == 'Y' and not any(pr.values()) and s not in C.FREE_ZERO_PRICE:
            E('Y product with no priced size', s)
    status = {p['sku']: p['status'] for p in P}
    for r in lib.read_csv(keep_n):
        if r['sku'] in status and status[r['sku']] != 'N':
            E('keep-n SKU is not N', r['sku'])
    fmt = subprocess.run([sys.executable, '-I', str(Path(__file__).with_name('joomla_xml_writer.py')), 'check',
                          str(file_path), str(C.JOOMLA_TEMPLATE)], capture_output=True, text=True)
    if 'FORMAT CHECK: PASSED' not in fmt.stdout:
        E('file format (writer check)', fmt.stdout[-300:])
    return P, err, ex, petite


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--master', required=True)
    ap.add_argument('--file', required=True)
    ap.add_argument('--prev', required=True, help='previous Joomla file (add-on prices are kept from it)')
    a = ap.parse_args()
    P, err, ex, petite = verify(a.master, a.file, a.prev)
    print(f"products {len(P)} | Y {sum(1 for p in P if p['status'] == 'Y')}")
    print('ERRORS:', dict(err) or 'none')
    for k, v in ex.items():
        print('  ', k, v)
    print('Live Petite >= Standard (recipe to fix):', petite)
    sys.exit(1 if err else 0)
