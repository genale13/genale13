# Mobile legibility check

**Result:** All ads pass in all sizes (1:1, 4:5, 9:16), including carousels C1 and C3. All text is 10 px or larger on a 360 px phone. All contrast is 4.5:1 or higher. In 9:16, all text is inside Meta's safe zone.

## Test method
- **Phone size:** 360 px wide, the smallest common phone. The 1080 px ad shows at 1/3 size. On a 390 px iPhone, text is 8% larger.
- **Contrast:** Each text colour against the lightest (or darkest) 5% of the pixels behind it. Target: 4.5:1 (WCAG 2.1 AA).
- **Layout:** No text, button or logo overlaps another. All text stays 48 px or more from the edges.

## Minimum sizes
| Text type | On the 1080 px ad | On a 360 px phone |
|---|---|---|
| Headline | 48 px | 16 px |
| Body text and benefits | 34 px | 11.3 px |
| Labels, button, legal line | 30 px | 10 px |

## Before and after
| Ad | Text items that pass, before | After | Smallest text on phone, before → after | Lowest contrast, after |
|---|---|---|---|---|
| 1B | 0 / 5 | 5 / 5 | 7.3 px → 10.0 px | 5.5 : 1 |
| 2A | 0 / 6 | 6 / 6 | 6.0 px → 10.0 px | 6.1 : 1 |
| 3A | 1 / 5 | 6 / 6 | 5.3 px → 10.0 px | 7.0 : 1 |
| C1 card 1 | 0 / 7 | 6 / 6 | 6.0 px → 10.0 px | 6.4 : 1 |
| C1 card 2 | 0 / 6 | 5 / 5 | 6.0 px → 10.0 px | 6.4 : 1 |
| C1 card 3 | 0 / 7 | 7 / 7 | 5.3 px → 10.0 px | 6.4 : 1 |

## Details, after
| Ad | Text | Type | Ad px | Phone px | Contrast |
|---|---|---|---|---|---|
| 1B | Christmas gifts for | headline | 52 | 17.3 | 5.5 : 1 |
| 1B | your team & clients | headline | 52 | 17.3 | 6.4 : 1 |
| 1B | No minimum order | body | 34 | 11.3 | 10.0 : 1 |
| 1B | 1 to 500+ gifts | body | 34 | 11.3 | 9.8 : 1 |
| 1B | Get a quote | button | 30 | 10.0 | 7.0 : 1 |
| 2A | Corporate gifting | label | 30 | 10.0 | 6.1 : 1 |
| 2A | Gifting the | headline | 60 | 20.0 | 7.4 : 1 |
| 2A | whole team? | headline | 60 | 20.0 | 7.7 : 1 |
| 2A | Send us one list. | body | 34 | 11.3 | 8.1 : 1 |
| 2A | We prepare every hamper. | body | 34 | 11.3 | 8.4 : 1 |
| 2A | Get a quote | button | 30 | 10.0 | 9.7 : 1 |
| 3A | For business owners | label | 30 | 10.0 | 10.5 : 1 |
| 3A | A free gift for you | headline | 64 | 21.3 | 11.1 : 1 |
| 3A | when you order Christmas gifts for | body | 34 | 11.3 | 10.1 : 1 |
| 3A | Get a quote | button | 30 | 10.0 | 7.0 : 1 |
| 3A | *On qualifying corporate orders. | legal | 30 | 10.0 | 9.7 : 1 |
| 3A | T&Cs apply. | legal | 30 | 10.0 | 9.0 : 1 |
| C1 card 1 | 01 | label | 30 | 10.0 | 7.3 : 1 |
| C1 card 1 | Corporate gifting | label | 30 | 10.0 | 6.4 : 1 |
| C1 card 1 | Christmas gifts for | headline | 48 | 16.0 | 7.4 : 1 |
| C1 card 1 | your team & clients | headline | 48 | 16.0 | 7.6 : 1 |
| C1 card 1 | No minimum order | body | 34 | 11.3 | 8.1 : 1 |
| C1 card 1 | 1 to 500+ gifts | body | 34 | 11.3 | 8.1 : 1 |
| C1 card 2 | 02 | label | 30 | 10.0 | 7.3 : 1 |
| C1 card 2 | Easy for business | label | 30 | 10.0 | 6.4 : 1 |
| C1 card 2 | Send one list. | headline | 48 | 16.0 | 7.4 : 1 |
| C1 card 2 | We prepare every hamper. | headline | 48 | 16.0 | 7.6 : 1 |
| C1 card 2 | Staff gifts and client hampers, in | body | 34 | 11.3 | 8.0 : 1 |
| C1 card 3 | 03 | label | 30 | 10.0 | 7.3 : 1 |
| C1 card 3 | This Christmas | label | 30 | 10.0 | 6.4 : 1 |
| C1 card 3 | Plus a free | headline | 48 | 16.0 | 7.4 : 1 |
| C1 card 3 | gift for you* | headline | 48 | 16.0 | 7.6 : 1 |
| C1 card 3 | Get a quote | button | 30 | 10.0 | 9.7 : 1 |
| C1 card 3 | When you order gifts for your team | body | 34 | 11.3 | 8.0 : 1 |
| C1 card 3 | *On qualifying corporate orders. T | legal | 30 | 10.0 | 8.4 : 1 |

## 4:5 and 9:16 versions
9:16 rule: no text or logo in the top 270 px, the bottom 672 px or the outer 65 px at each side (Meta Stories and Reels).

| Ad | Size | Text items that pass | Smallest text on phone | Lowest contrast | Outside the margins / safe zone |
|---|---|---|---|---|---|
| 1B | 4:5 | 5 / 5 | 10.0 px | 5.1 : 1 | 0 |
| 1B | 9:16 | 4 / 4 | 11.3 px | 5.3 : 1 | 0 |
| 2A | 4:5 | 6 / 6 | 10.0 px | 6.1 : 1 | 0 |
| 2A | 9:16 | 5 / 5 | 10.0 px | 6.1 : 1 | 0 |
| 3A | 4:5 | 6 / 6 | 10.0 px | 7.0 : 1 | 0 |
| 3A | 9:16 | 4 / 4 | 10.0 px | 5.4 : 1 | 0 |

## Carousel C3 (why gift hampers, 4 cards)
C3 uses text above the minimum: labels 32 px, body 36 px, headline 54 px. Layout issues (overlaps or text closer than 48 px to an edge): 0.

| Card | Text items that pass | Smallest text on phone | Lowest contrast |
|---|---|---|---|
| C3 card 1 | 5 / 5 | 10.7 px | 7.0 : 1 |
| C3 card 2 | 5 / 5 | 10.7 px | 6.8 : 1 |
| C3 card 3 | 6 / 6 | 10.7 px | 7.0 : 1 |
| C3 card 4 | 7 / 7 | 10.0 px | 6.8 : 1 |

| Card | Text | Type | Ad px | Phone px | Contrast |
|---|---|---|---|---|---|
| C3 card 1 | For business owners | label | 32 | 10.7 | 10.4 : 1 |
| C3 card 1 | 3 reasons | headline | 54 | 18.0 | 7.0 : 1 |
| C3 card 1 | to gift | headline | 54 | 18.0 | 10.1 : 1 |
| C3 card 1 | Christmas hampers | headline | 54 | 18.0 | 9.8 : 1 |
| C3 card 1 | For your team, your clients and yo | body | 36 | 12.0 | 9.5 : 1 |
| C3 card 2 | 01 | label | 32 | 10.7 | 7.2 : 1 |
| C3 card 2 | Your team | label | 32 | 10.7 | 10.4 : 1 |
| C3 card 2 | Your team | headline | 54 | 18.0 | 10.1 : 1 |
| C3 card 2 | feels valued | headline | 54 | 18.0 | 6.8 : 1 |
| C3 card 2 | A thank-you that builds loyalty an | body | 36 | 12.0 | 9.5 : 1 |
| C3 card 3 | 02 | label | 32 | 10.7 | 7.2 : 1 |
| C3 card 3 | Your clients | label | 32 | 10.7 | 10.4 : 1 |
| C3 card 3 | Clients | headline | 54 | 18.0 | 10.1 : 1 |
| C3 card 3 | remember | headline | 54 | 18.0 | 7.0 : 1 |
| C3 card 3 | who thanked them | headline | 54 | 18.0 | 9.8 : 1 |
| C3 card 3 | Stay top of mind for the year ahea | body | 36 | 12.0 | 9.5 : 1 |
| C3 card 4 | 03 | label | 32 | 10.7 | 7.2 : 1 |
| C3 card 4 | Your time | label | 32 | 10.7 | 10.4 : 1 |
| C3 card 4 | Every gift. | headline | 54 | 18.0 | 10.1 : 1 |
| C3 card 4 | One order. | headline | 54 | 18.0 | 6.8 : 1 |
| C3 card 4 | Get a quote | button | 30 | 10.0 | 6.9 : 1 |
| C3 card 4 | No minimum order | body | 36 | 12.0 | 9.5 : 1 |
| C3 card 4 | 1 to 500+ gifts | body | 36 | 12.0 | 9.5 : 1 |
