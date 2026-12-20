"""Smoke-test rendered publication pages after npm run build."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET
root=Path(".next/server/app")
class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(); self.tags=[]; self.links=[]; self.ids=set(); self.lang=None; self.canonical=None
        self.feed(path.read_text())
    def handle_starttag(self,tag,attrs):
        a=dict(attrs); self.tags.append(tag)
        if tag=="html": self.lang=a.get("lang")
        if tag=="a" and "href" in a: self.links.append(a["href"])
        if "id" in a: self.ids.add(a["id"])
        if tag=="link" and a.get("rel")=="canonical": self.canonical=a.get("href")
pages={}
for p in root.rglob("*.html"):
    rel=p.relative_to(root).as_posix()
    if rel.startswith("_"): continue
    route="/" if rel=="index.html" else "/"+rel[:-5]
    pages[route]=Page(p)
assert len(pages)==18, list(pages)
for route,p in pages.items():
    assert p.lang==("zh-CN" if route.startswith("/zh") else "en"), route
    assert "header" in p.tags and "footer" in p.tags,route
    if route!="/thank-you": assert p.canonical=="https://lentivirusvector.com"+route.rstrip("/"),(route,p.canonical)
    for link in p.links:
        u=urlsplit(link)
        if u.scheme or u.netloc: continue
        if not u.path or u.path.startswith("/"):
            target=u.path or route
            if target=="/rss.xml": continue
            if target.startswith("/toolkit/"):
                assert Path("public"+target).exists(),target
                continue
            assert target in pages,(route,link)
            if u.fragment and u.fragment.startswith("section-"):
                assert u.fragment in pages[target].ids,(route,link)
for en in [p for p in pages if p.startswith("/articles/")]:
    assert "/zh"+en in pages, en
print(f"Validated {len(pages)} rendered pages: language, shared chrome, canonical URLs, internal routes, article TOCs and download file.")
