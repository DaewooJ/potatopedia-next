"""One pass over the site's own styles: the older cream, bronze and red become the app's ink, paper and brass (31 Dec 2026).
Run once on a clean tree; kept so the change can be read. Not touched: mails, admin, api, share pictures, newsletter and tuber colours."""
import pathlib, re
SKIP = ("app/admin", "app/api", "opengraph-image", "newsletter-email", "news-write", "newsletters.js", "og-overrides", "authors", "components/HomeAsk", "components/HeroSearch", "components/HomeTrending", "components/HomeCountries", "baked", "varieties-atlas.js", "varieties-data", "lib/data.js", "lib/fonts", "blog-posts", "faostat", "magazine.js")
HEX = {"FBF8F2":"FFFFFF","F2EADC":"F7F5F0","F6F1E8":"FFFFFF","16140F":"11110D","0A0A0D":"11110D","F4F1EC":"FFFFFF","B7B2AA":"CFD2CB","A9A49C":"CFD2CB","DCD7CF":"E4E5DF","8E8A83":"A9ABA3","9A958D":"A9ABA3","E2C08D":"C8993E","9A7238":"85601A","E6DCCB":"DCDAD3","DCD0BB":"CFCCC3","CDBFA6":"BBB8AE","5E584D":"66655F","6E675B":"66655F","2E2A23":"2B2A25","B79A6B":"85601A","EEE6D8":"EBE9E3","FFFDF9":"FFFFFF","FFFDF8":"FFFFFF","E8E2D8":"E4E5DF","EDE6D8":"FFFFFF","F8F3EA":"F7F5F0","EFE7D8":"EBE9E3"}
def small(m):
    n = int(m.group(1)); return "3px" if n >= 5 else m.group(0)
def radius(m): return m.group(1) + re.sub(r"(\d+)px", small, m.group(2))
def go(t, name):
    t = re.sub(r"#([0-9A-Fa-f]{6})\b", lambda m: "#" + HEX.get(m.group(1).upper(), m.group(1)), t)
    t = t.replace("rgba(154,114,56", "rgba(133,96,26").replace("rgba(226,192,141", "rgba(200,153,62")
    # red: a button becomes ink; an error stays red, in the app's own red
    t = re.sub(r"btn\(\"#C62828\"", 'btn("var(--accent-bg)"', t)
    t = re.sub(r"const RED = \"#C62828\"", 'const RED = "var(--accent-bg)"', t)
    t = re.sub(r"(role=\"alert\"[^>]*?color: )RED", r'\1"var(--red)"', t)
    t = re.sub(r"background: ?(\")?#C62828(\")?", lambda m: 'background: "var(--accent-bg)"' if m.group(1) else "background: var(--accent-bg)", t)
    t = re.sub(r"background: ?#A61F1F", "background: #3A3932", t)
    t = re.sub(r"(-err \{[^}]*color: )#C62828", r"\1var(--red)", t)
    if "printStyles" in name: t = t.replace("#C62828", "#11110D")
    else: t = re.sub(r"color: ?(\")?#C62828(\")?", lambda m: 'color: "var(--gold)"' if m.group(1) else "color: var(--gold)", t).replace("#C62828", "var(--gold)") if "opengraph" not in name else t
    t = re.sub(r"(border(?:-(?:top|bottom)-(?:left|right))?-radius: ?)([^;}\"]+)", radius, t)
    t = re.sub(r"(borderRadius: ?\")([^\"]+)", radius, t)
    t = re.sub(r"(borderRadius: ?)(\d+)\b", lambda m: m.group(1) + ("3" if int(m.group(2)) >= 5 else m.group(2)), t)
    t = re.sub(r"letter-spacing: ?(\.1[2-9]|\.2\d?)em", "letter-spacing: .09em", t)
    t = re.sub(r"letterSpacing: ?\"\.(1[2-9]|2\d?)em\"", 'letterSpacing: ".09em"', t)
    t = re.sub(r"(em[^{\n]*\{ )font-style: italic; color: var\(--gold\);", r"\1font-style: normal; color: inherit;", t)
    return t
n = 0
for root in ("app", "components", "lib"):
    for f in sorted(pathlib.Path(root).rglob("*")):
        s = str(f)
        if f.suffix not in (".js", ".jsx", ".mjs") or any(k in s for k in SKIP): continue
        a = f.read_text(); b = go(a, s)
        if a != b: f.write_text(b); n += 1
print(n, "files")
