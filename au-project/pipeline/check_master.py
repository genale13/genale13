#!/usr/bin/env python3
"""Check the master recipes against the rules. Report only: it does not change the master.

  python3 au-project/pipeline/check_master.py --master <master.xlsx>

Checks: every ingredient name finds a Joomla code; no discontinued code; flower box size by stems
(15 or more stems, greenery included -> Large Flower Box, else Small Flower Box; Andrew, 1 Dec 2026);
items that were replaced on 3 Dec (Chocolatier Gift Box 80g, truffles); live-title colour words (Lavender, Mauve, Fuchsia).
"""
import argparse
import collections
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import config as C                      # noqa: E402
import lib                              # noqa: E402

REPLACED = re.compile(r'Chocolatier Gift Box 80g|Chocolatier Gift Box 140g|^Truffles', re.I)

if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--master', required=True)
    a = ap.parse_args()
    cat = lib.Catalog()
    M = lib.load_master(a.master)
    issues = collections.defaultdict(list)
    for s, m in M.items():
        if m['title'] and re.search(r'lavender|mauve|fuchsia', str(m['title']), re.I):
            issues['title colour word'].append((s, m['title']))
        for i, rec in enumerate(m['rec']):
            sz = C.SIZES[i]
            names = [n for n, q in rec]
            for n, q in rec:
                c = cat.code(n)
                if c not in cat.au:
                    issues['no Joomla code'].append((s, sz, n))
                elif c in C.DISCONTINUED:
                    issues['discontinued'].append((s, sz, n))
                if REPLACED.search(n):
                    issues['replaced item still used'].append((s, sz, n))
            small, large = 'Small Flower Box' in names, 'Large Flower Box' in names
            if small != large:
                stems = sum(q for n, q in rec if cat.is_stem(n))
                if (stems >= C.LARGE_BOX_MIN_STEMS) != large:
                    issues['box size vs stems'].append((s, sz, stems, 'Large' if large else 'Small'))
    print('products', len(M))
    for k in ['no Joomla code', 'discontinued', 'box size vs stems', 'replaced item still used', 'title colour word']:
        v = issues.get(k, [])
        print(f'{k}: {len(v)}', v[:10])
    sys.exit(1 if any(issues.values()) else 0)
