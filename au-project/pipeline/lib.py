"""Shared functions: ingredient catalog (Joomla list + artifact costs), master reader, price rule."""
import csv
import collections
import math
import re

import openpyxl

import config as C

LINE = re.compile(r'^\s*(\d+(?:\.\d+)?)\s*×\s*(.+?)\s*$')
NON_STEM = re.compile(r'box|basket|card|vase|jar|bowl|urn|wreath|cross|saddle|form|oasis|tray|pot\b|heart|foam|'
                      r'cellophane|tissue|paper|ribbon|bow|raffia|balloon|teddy|candle', re.I)


def norm(s):
    return re.sub(r'\s+', ' ', str(s).strip().lower())


def parse_recipe(text):
    """'2 × Roses Red' lines -> [(name, qty), ...]"""
    out = []
    for line in str(text or '').split('\n'):
        m = LINE.match(line)
        if m:
            q = m.group(1)
            out.append((m.group(2), float(q) if '.' in q else int(q)))
    return out


def up95(x):
    """Round UP to the next price ending in 4.95 or 9.95 (an exact 84.95 stays 84.95)."""
    x = round(x, 2)
    return round(math.ceil(round(x + 0.05, 2) / 5) * 5 - 0.05, 2)


def rule_price(cost, size, roses_everywhere=False):
    f = C.FACTOR_ROSES_EVERYWHERE if roses_everywhere else C.FACTOR
    return up95(cost * f[size])


class Catalog:
    """Joomla ingredient list (valid codes and names) + ingredients artifact (costs)."""

    def __init__(self, ingredient_list=C.INGREDIENT_LIST, artifact_costs=C.ARTIFACT_COSTS):
        with open(ingredient_list, encoding='utf-8', errors='replace') as f:
            self.au = {r['sku']: r for r in csv.DictReader(f)}
        with open(artifact_costs, encoding='utf-8') as f:
            self.art = sorted(csv.DictReader(f), key=lambda r: int(r['row']))
        self.au_by_name, self.art_by_name = {}, {}
        for s, r in self.au.items():
            self.au_by_name.setdefault(norm(r['Name']), s)
        for i, r in enumerate(self.art):
            self.art_by_name.setdefault(norm(r['name']), i)
        self._cost = {}

    def name(self, code):
        n = self.au[code]['Name']
        return int(n) if n.isdigit() else n          # an ingredient called '18' is a number in the export

    def resolve(self, name):
        n = norm(name)
        if n in C.ALIASES and C.ALIASES[n] in self.au:
            return C.ALIASES[n]
        if n in self.art_by_name:
            r = self.art[self.art_by_name[n]]
            for c in (r['netsuite_v5'], r['key']):
                if c in self.au:
                    return c
        return self.au_by_name.get(n)

    def code(self, name):
        c = self.resolve(name)
        c = C.CODE_FIX.get(c, c)
        return self.old_sku(c)

    def old_sku(self, c):
        """Kensy, 10 Dec 2026: an old ingredient keeps its old Joomla SKU (artifact column A); the NEW SKU
        (NetSuite) is used in Joomla only for new ingredients, which have no old Joomla SKU."""
        if not hasattr(self, '_old'):
            self._old = {}
            with open(C.OLD_JOOMLA_LIST, encoding='utf-8', errors='replace') as f:
                old = {r['sku'] for r in csv.DictReader(f) if r.get('is-active', '1') == '1'}
            for r in self.art:
                k, ns = r['key'], r['netsuite_v5']
                if ns and k != ns and k in old and k in self.au:
                    self._old.setdefault(ns, k)
        return self._old.get(c, c)

    def unit_cost(self, code):
        """Cost from the ingredients artifact (first row that has the key or the v5 code); else the Joomla list price."""
        if code not in self._cost:
            v = None
            for r in self.art:
                if code in (r['key'], r['netsuite_v5']) and r['cost'] and float(r['cost']):
                    v = float(r['cost'])
                    break
            if v is None:
                v = float(self.au[code]['Price AUD']) if code in self.au else 0.0
            self._cost[code] = v
        return self._cost[code]

    def is_stem(self, name):
        c = self.code(name)
        return c in self.au and self.au[c]['Type'] == 'FLOWER/PLANT' and not NON_STEM.search(name)


def load_master(path):
    """Master 'Approved' tab -> {sku: {cat, title, rec[4], roses_everywhere, store_action}}"""
    ws = openpyxl.load_workbook(path, read_only=True)['Approved']
    rows = ws.iter_rows(min_row=2, values_only=True)
    hdr = list(next(rows))
    i_re = hdr.index('Roses Everywhere (v38)')
    i_sa = hdr.index('Store action')
    out = {}
    for r in rows:
        if r[1]:
            out[r[1]] = dict(cat=r[0], title=r[2], rec=[parse_recipe(c) for c in r[4:8]],
                             roses_everywhere='ROSES EVERYWHERE' in str(r[i_re] or ''),
                             store_action=str(r[i_sa] or ''))
    return out


def is_addon(sku, master):
    if sku in master:
        return master[sku]['cat'] == C.ADDON_CATEGORY
    return bool(re.match(C.ADDON_SKU_PATTERN, str(sku)))


def target_recipe(catalog, master_recipe):
    t = collections.OrderedDict()
    for name, q in master_recipe:
        c = catalog.code(name)
        if c not in catalog.au:
            raise SystemExit(f'Master ingredient without a Joomla code: {name!r} -> {c}')
        t[c] = t.get(c, 0) + q
    return t


def read_csv(path):
    with open(path, encoding='utf-8') as f:
        return list(csv.DictReader(f))
