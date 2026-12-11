"""Paths, rules and constants of the AU recipes & Joomla pipeline.

Change the INPUT file names here when you refresh an input (new Joomla ingredient export,
new snapshot of the ingredients artifact, new images list). Everything else reads from here.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]          # repo root (genale13)
PROJECT = ROOT / 'au-project'
INPUTS = PROJECT / 'inputs'

# ---- inputs (refresh these, then rebuild) -------------------------------------------
INGREDIENT_LIST = INPUTS / 'ingredient-list-au_v10_Dec 10.csv'  # Joomla import v10 (Dec 10): SKU = artifact column A (Kensy)
ARTIFACT_COSTS = INPUTS / 'artifact-costs_Dec 11_rev124.csv'  # artifact rev 124 (V9.16 keys, V9.20 Highland A$1.50, V9.21 Bridge Mix 35g)
OLD_JOOMLA_LIST = INPUTS / 'ingredient-list-au_Dec_3.csv'           # Joomla codes that existed before the new NetSuite items: old ingredients keep these SKUs (Kensy, 10 Dec 2026)
IMAGES_LIST = INPUTS / 'images-list_2026-12-03.csv'                  # 'AU product images: one list' (status Y list)
KEEP_N = INPUTS / 'keep-n.csv'                                       # SKUs that stay N whatever the list says, with the reason
JOOMLA_TEMPLATE = ROOT / 'Joomla_AU-Recipes-Prices_v18.xlsx'         # export-format template (passes the writer's golden test)

SIZES = ['Petite', 'Standard', 'Deluxe', 'Supersize']

# ---- price rule (Ashraf 1 Dec 2026; T 2 Dec 2026) -----------------------------------
# price = cost x factor, round UP to the next x4.95 / x9.95, then a A$5 ladder Standard -> Deluxe -> Supersize.
FACTOR = {'Petite': 5.5, 'Standard': 5.5, 'Deluxe': 4.95, 'Supersize': 4.675}
FACTOR_ROSES_EVERYWHERE = {'Petite': 4.0, 'Standard': 4.0, 'Deluxe': 3.6, 'Supersize': 3.4}
LADDER_STEP = 5
# Free gourmet items (Kensy, 8 Dec 2026): 1 x Marshmallows, price 0 is OK.
FREE_ZERO_PRICE = {'BLX-FG', 'PRM-01', 'PRM-04', 'PRM-05'}   # PRM-05 = 1 x Coffee Regular 15g (Kensy, 8 Dec)
FIXED_PRICES = {'VC-01': ('Standard', 20), **{s: ('Standard', 0) for s in FREE_ZERO_PRICE}}   # A$20 voucher; free items A$0
ADDON_CATEGORY = 'Add-Ons'                                           # master category: add-ons keep their current price (rule A1)
ADDON_SKU_PATTERN = r'(AURP|AU-ADD-|RP)'                             # add-on test for products that are not in the master

# ---- recipe rules ---------------------------------------------------------------------
LARGE_BOX_MIN_STEMS = 15     # 15 or more stems, greenery included, take the Large Flower Box (Andrew, 1 Dec 2026)

# Discontinued codes (Sergey's v6 DEL list + unmapped): never on a line with a quantity.
DISCONTINUED = {'ING-1180', 'ING-1374', 'ING-1546', 'ING-1195', 'ING-1505', 'ING-437', 'ING-1032', 'ING-1421',
                'ING-1159', 'ING-1066', 'ING-1161', 'ING-1182', 'ING-1196', 'ING-1197', 'ING-1199', 'ING-1210',
                'ING-279', 'ING-583', 'ING-998'}

# Master ingredient name -> Joomla code, where the name alone does not find the right code.
ALIASES = {
    'large flower box': 'ING-001600', 'small flower box': 'ING-1558', 'floral foam 1/12 brick': 'ING-1493',
    'tissue paper': 'ING-003800', 'greeting card': 'ING-000605', 'glass vase clear': 'ING-008000', 'red bow': 'ING-417',
    'red apple': 'ING-001700', 'green apple': 'ING-001700', 'apple': 'ING-001700', 'green pear': 'ING-001700',
    'yellow pear': 'ING-001700', 'brown pear': 'ING-001700', 'pear': 'ING-001700', 'banana': 'ING-001701',
    'red grape bunch': 'ING-001702', 'green grape bunch': 'ING-001702', 'kiwi': 'ING-001703', 'mango': 'ING-001704',
    'orange': 'ING-001705', 'lindor 150g gift box - assorted': 'ING-002036', 'cavalier bridge mix 40g': 'ING-004402',
    'square box #13': 'ING-005002', 'lindor tablets 100g - milk salted caramel': 'ING-002035',
    'lindor bags 123g - milk salted caramel': 'ING-002033', 'lindor tablets 100g - tiramisu': 'ING-002034',
    'lindor bags 123g - tiramisu': 'ING-002032',
    'lindor 150g gift box - pink assorted': 'ING-002037',   # new Lindt codes (artifact V9.13, Kensy 9 Dec: NetSuite codes)
    'gourmet - marshmallows - 50g': 'ING-004401', 'bridge mix 35g': 'ING-004402', 'gourmet : coffee regular - 15g': 'ING-002004',
    'koko black - chocolatier box 80g': 'ING-002030', 'koko black - chocolatier box 150g': 'ING-002031',   # identical to the NetSuite / stock SKU (Kensy, 8 Dec 2026)
}
# A code the resolver finds -> the code Joomla holds for the same item.
CODE_FIX = {'ING-002016': 'ING-004401', 'ING-008000': 'ING-009100',   # SKU = artifact column A (Kensy, 10 Dec 2026)
            'ING-001500': 'ING-1493', 'ING-003800': 'ING-1504', 'ING-000602': 'ING-000605', 'ING-005003': 'ING-005002',
            'ING-1203': 'ING-1351', 'ING-303': 'ING-1024'}
