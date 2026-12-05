#!/usr/bin/env python3
"""Arma las dos landing pages de UKUU (SEO y Ads) desde fuentes compartidas.

Uso:  python3 src/build.py [carpeta_de_salida]   (por defecto: la carpeta que contiene src/)

- styles.css y app.js: comunes a las dos páginas.
- partials.html: bloques HTML marcados con <!-- @partial nombre --> ... <!-- @end -->.
- pages/seo.html y pages/ads.html: esqueleto de cada página.
- faq.py: preguntas frecuentes (se usan en el HTML y en los datos estructurados).
- assets/: sprite SVG, favicon e imagen final en base64, logotipo oficial a color
  (logo-color.webp), logotipo «Positivo» petróleo (logo-petrol.webp, para fondo
  turquesa) y fotos comprimidas (photos/*.webp). Todo va dentro del HTML.

Sintaxis: {{> parcial}} incluye un parcial; {{VARIABLE}} inserta una variable.
"""
import base64
import html
import json
import pathlib
import re
import sys

SRC = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(SRC))
import faq  # noqa: E402

OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else SRC.parent
VERSION = "v6"
WIX_ID = "57848e_e704312b9278452986528d9863529e97~mv2.jpeg"
WIX = "https://static.wixstatic.com/media/" + WIX_ID


def read(rel):
    return (SRC / rel).read_text(encoding="utf-8")


def datauri(rel):
    """Archivo binario (webp, png) como data URI, para que cada página sea autónoma."""
    mime = {".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg"}[pathlib.Path(rel).suffix]
    return "data:%s;base64,%s" % (mime, base64.b64encode((SRC / rel).read_bytes()).decode("ascii"))


def sprite():
    svg = read("assets/sprite.svg").strip()
    logo = ('<symbol id="ukuu-logo-petrol" viewBox="0 0 296 137">'
            '<image width="296" height="137" href="%s"/></symbol>' % datauri("assets/logo-petrol.webp"))
    head, tail = svg.rsplit("</svg>", 1)
    return head + logo + "</svg>" + tail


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
        # Logotipo oficial «Color principal» (manual de marca), para fondo blanco o claro.
        "LOGO": datauri("assets/logo-color.webp"),
        "BAND": read("assets/band.datauri").strip(),
        # Fotos del banco de UKUU (Google Drive), recortadas y comprimidas en WebP.
        "IMG_SESSION": datauri("assets/photos/session.webp"),
        "IMG_COMPASS": datauri("assets/photos/compass.webp"),
        "IMG_DESK": datauri("assets/photos/desk.webp"),
        # Sprite de iconos + logotipo oficial «Positivo» (petróleo, para fondo turquesa #3FB296).
        # Se guarda una sola vez como <symbol> y se usa 3 veces con <use>: sello, banda y pie.
        "SPRITE": sprite(),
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
        "COACH_MOD": "",
        "COACH_PHOTO": "",
        "JSONLD": json.dumps(seo_ld, ensure_ascii=False, indent=2),
    })
    ads = build("ads", {
        "FAQ_TOP": faq_html(faq.ADS_TOP),
        "FAQ_MORE": faq_html(faq.ADS_MORE),
        "FAQ_MORE_N": str(len(faq.ADS_MORE)),
        # En Ads no hay retrato en la portada: la sección «Quién te acompaña» lo muestra.
        "COACH_MOD": " coach--photo",
        "COACH_PHOTO": "{{> coach_photo}}",
    })
    names = ("ukuu-landing-seo_%s.html" % VERSION, "ukuu-landing-ads_%s.html" % VERSION)
    (OUT / names[0]).write_text(seo, encoding="utf-8")
    (OUT / names[1]).write_text(ads, encoding="utf-8")
    for name in names:
        p = OUT / name
        print("%-28s %7.1f KB" % (name, p.stat().st_size / 1024))


if __name__ == "__main__":
    main()
