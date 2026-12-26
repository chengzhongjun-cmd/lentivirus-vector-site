"""Smoke-test rendered publication pages after npm run build."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET
site="https://www.lentivirusvector.com"
root=Path(".next/server/app")
class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(); self.tags=[]; self.links=[]; self.ids=set(); self.lang=None; self.canonical=None; self.languages={}; self.noindex=False
        self.feed(path.read_text())
    def handle_starttag(self,tag,attrs):
        a=dict(attrs); self.tags.append(tag)
        if tag=="html": self.lang=a.get("lang")
        if tag=="a" and "href" in a: self.links.append(a["href"])
        if "id" in a: self.ids.add(a["id"])
        if tag=="link" and a.get("rel")=="canonical":
            assert self.canonical is None
            self.canonical=a.get("href")
        if tag=="link" and a.get("hreflang"): self.languages[a["hreflang"]]=a["href"]
        if tag=="meta" and a.get("name")=="robots": self.noindex="noindex" in a.get("content","")
        if tag=="meta" and a.get("property")=="og:url": assert a["content"].startswith(site+"/")
pages={}
for p in root.rglob("*.html"):
    rel=p.relative_to(root).as_posix()
    if rel.startswith("_"): continue
    route="/" if rel=="index.html" else "/"+rel[:-5]
    pages[route]=Page(p)
# The contact page renders at request time.
dynamic={"/collaborate","/request-cdmo-shortlist"}
assert {"/","/zh","/tracker","/directory/lentiviral-vector-cdmo","/thank-you"} <= pages.keys()
assert pages["/thank-you"].noindex
sitemap=ET.parse(root/"sitemap.xml.body")
entries=sitemap.findall("{*}url")
urls=[entry.findtext("{*}loc") for entry in entries]
expected={site+r.rstrip("/") for r,p in pages.items() if not p.noindex} | {site+r for r in dynamic}
assert set(urls)==expected and len(urls)==len(expected), set(urls)^expected
assert "Sitemap: "+site+"/sitemap.xml" in (root/"robots.txt.body").read_text()
for entry,url in zip(entries,urls):
    route=urlsplit(url).path or "/"
    if route in ("/","/zh") or "/articles/" in route:
        path=route.removeprefix("/zh").rstrip("/")
        languages={"en":site+path,"zh-CN":site+"/zh"+path,"x-default":site+path}
        assert pages[route].languages==languages,route
        assert {e.get("hreflang"):e.get("href") for e in entry.findall("{*}link")}==languages,route
for route,p in pages.items():
    assert p.lang==("zh-CN" if route.startswith("/zh") else "en"), route
    assert "header" in p.tags and "footer" in p.tags,route
    if not p.noindex: assert p.canonical==site+route.rstrip("/"),(route,p.canonical)
    for link in p.links:
        u=urlsplit(link)
        if u.scheme or u.netloc: continue
        if not u.path or u.path.startswith("/"):
            target=u.path or route
            if target=="/rss.xml": continue
            if target.startswith("/toolkit/"):
                assert Path("public"+target).exists(),target
                continue
            assert target in pages or target in dynamic,(route,link)
            if u.fragment and u.fragment.startswith("section-") and target in pages:
                assert u.fragment in pages[target].ids,(route,link)
for en in [p for p in pages if p.startswith("/articles/")]:
    assert "/zh"+en in pages, en
print(f"Validated {len(pages)} rendered pages: language, shared chrome, canonical URLs, internal routes, article TOCs and download file.")
