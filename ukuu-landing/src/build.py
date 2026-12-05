#!/usr/bin/env python3
"""Arma las dos landing pages de UKUU (SEO y Ads) desde fuentes compartidas.

Uso:  python3 src/build.py [carpeta_de_salida]   (por defecto: la carpeta que contiene src/)

- styles.css y app.js: comunes a las dos páginas.
- partials.html: bloques HTML marcados con <!-- @partial nombre --> ... <!-- @end -->.
- pages/seo.html y pages/ads.html: esqueleto de cada página.
- faq.py: preguntas frecuentes (se usan en el HTML y en los datos estructurados).
- assets/: sprite SVG, logo, favicon e imagen final en base64 (páginas autónomas).

Sintaxis: {{> parcial}} incluye un parcial; {{VARIABLE}} inserta una variable.
"""
import html
import json
import pathlib
import re
import sys

SRC = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(SRC))
import faq  # noqa: E402

OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else SRC.parent
WIX_ID = "57848e_e704312b9278452986528d9863529e97~mv2.jpeg"
WIX = "https://static.wixstatic.com/media/" + WIX_ID


def read(rel):
    return (SRC / rel).read_text(encoding="utf-8")


def load_partials():
    text = read("partials.html")
    parts = {}
    for m in re.finditer(r"<!-- @partial ([a-z0-9_]+) -->\n(.*?)<!-- @end -->", text, re.S):
        if m.group(1) in parts:
            raise SystemExit("Parcial duplicado: " + m.group(1))
        parts[m.group(1)] = m.group(2).rstrip("\n")
    return parts


def render(tpl, partials, ctx):
    for _ in range(8):
        new = re.sub(r"\{\{> ([a-z0-9_]+)\}\}", lambda m: partials[m.group(1)], tpl)
        new = re.sub(r"\{\{([A-Z0-9_]+)\}\}", lambda m: ctx[m.group(1)], new)
        if new == tpl:
            break
        tpl = new
    left = re.findall(r"\{\{[^}]*\}\}", tpl)
    if left:
        raise SystemExit("Marcadores sin resolver: " + ", ".join(sorted(set(left))))
    return tpl


def plain(fragment):
    """Texto plano para JSON-LD a partir de un fragmento HTML."""
    txt = re.sub(r"<[^>]+>", "", fragment)
    txt = html.unescape(txt).replace(" ", " ")
    return re.sub(r"\s+", " ", txt).strip()


def faq_html(items, track="faq_open"):
    out = []
    for q, a in items:
        paras = "".join("<p>%s</p>" % p for p in a)
        out.append('<details data-ukuu-toggle="%s"><summary>%s</summary><div class="faq__answer">%s</div></details>' % (track, q, paras))
    return "\n".join("              " + line for line in out).lstrip()


def faq_jsonld(items):
    return [
        {"@type": "Question", "name": plain(q), "acceptedAnswer": {"@type": "Answer", "text": plain(" ".join(a))}}
        for q, a in items
    ]


def build(page, ctx_extra):
    partials = load_partials()
    ctx = {
        "FAVICON": read("assets/favicon.datauri").strip(),
        "LOGO": read("assets/logo.datauri").strip(),
        "BAND": read("assets/band.datauri").strip(),
        "SPRITE": read("assets/sprite.svg").strip(),
        # Fotos de Beatriz servidas por Wix (retrato 4:5 y recorte de cara 1:1).
        "IMG_P480": WIX + "/v1/fill/w_480,h_600,q_82,enc_auto/" + WIX_ID,
        "IMG_P640": WIX + "/v1/fill/w_640,h_800,q_82,enc_auto/" + WIX_ID,
        "IMG_P960": WIX + "/v1/fill/w_960,h_1200,q_80,enc_auto/" + WIX_ID,
        "IMG_FACE": WIX + "/v1/crop/x_243,y_95,w_600,h_600/fill/w_176,h_176,q_85,enc_auto/" + WIX_ID,
        "AGENDA": "https://www.coaching-ukuu.com/agenda",
        "WA": "https://wa.me/573181051204",
    }
    ctx.update(ctx_extra)
    tpl = read("pages/%s.html" % page)
    out = render(tpl, partials, ctx)
    # CSS y JS al final, sin pasar por el motor de marcadores.
    out = out.replace("/*@CSS@*/", read("styles.css").strip())
    out = out.replace("/*@JS@*/", read("app.js").strip())
    return out


def main():
    OUT.mkdir(parents=True, exist_ok=True)

    seo_ld = json.loads(read("jsonld_seo.json"))
    seo_ld["@graph"].append({
        "@type": "FAQPage",
        "@id": "https://www.coaching-ukuu.com/coaching-profesional-online#preguntas",
        "mainEntity": faq_jsonld(faq.SEO_TOP + faq.SEO_MORE),
    })
    seo = build("seo", {
        "FAQ_TOP": faq_html(faq.SEO_TOP),
        "FAQ_MORE": faq_html(faq.SEO_MORE),
        "FAQ_MORE_N": str(len(faq.SEO_MORE)),
        "STEPS_MOD": "",
        "JSONLD": json.dumps(seo_ld, ensure_ascii=False, indent=2),
    })
    ads = build("ads", {
        "FAQ_TOP": faq_html(faq.ADS_TOP),
        "FAQ_MORE": faq_html(faq.ADS_MORE),
        "FAQ_MORE_N": str(len(faq.ADS_MORE)),
        "STEPS_MOD": " steps--row",
    })
    (OUT / "ukuu-landing-seo_v4.html").write_text(seo, encoding="utf-8")
    (OUT / "ukuu-landing-ads_v4.html").write_text(ads, encoding="utf-8")
    for name in ("ukuu-landing-seo_v4.html", "ukuu-landing-ads_v4.html"):
        p = OUT / name
        print("%-28s %7.1f KB" % (name, p.stat().st_size / 1024))


if __name__ == "__main__":
    main()
