"""Validate metadata, visible headings, schema and sitemap against rendered Next.js output."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import json
import xml.etree.ElementTree as ET

SITE = "https://www.lentivirusvector.com"
ROOT = Path(".next/server/app")

class Page(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.canonical = []; self.alternates = {}; self.noindex = False
        self.h1 = 0; self.schema = []; self.lang = ""; self.description = ""; self.title = ""
        self.read_json = False; self.read_title = False; self.buf = ""; self.feed(source)
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html": self.lang = a.get("lang")
        if tag == "h1": self.h1 += 1
        if tag == "title": self.read_title = True
        if tag == "link":
            if a.get("rel") == "canonical": self.canonical.append(a["href"])
            if a.get("hreflang"): self.alternates[a["hreflang"]] = a["href"]
        if tag == "meta":
            if a.get("name") == "description": self.description = a.get("content", "")
            if a.get("name") == "robots": self.noindex = "noindex" in a.get("content", "")
        if tag == "script" and a.get("type") == "application/ld+json":
            self.read_json = True; self.buf = ""
    def handle_data(self, data):
        if self.read_json: self.buf += data
        if self.read_title: self.title += data
    def handle_endtag(self, tag):
        if tag == "script" and self.read_json:
            j = json.loads(self.buf); self.schema.extend(j.get("@graph", [j])); self.read_json = False
        if tag == "title": self.read_title = False

def schema_type(page, t):
    return [s for s in page.schema if s.get("@type") == t]

pages = {}
for file in ROOT.rglob("*.html"):
    rel = file.relative_to(ROOT).as_posix()
    if rel.startswith("_"): continue
    route = "/" if rel == "index.html" else "/" + rel[:-5]
    pages[route] = Page(file.read_text())
sitemap = ET.parse(ROOT/"sitemap.xml.body")
entries = sitemap.findall("{*}url")
urls = [e.findtext("{*}loc") for e in entries]
assert len(urls) == len(set(urls)), "Duplicate sitemap entry"
expected = {SITE + p.rstrip("/") for p, page in pages.items() if not page.noindex} | {SITE+"/collaborate", SITE+"/request-cdmo-shortlist"}
assert set(urls) == expected, set(urls)^expected
titles = set()
for route, p in pages.items():
    assert p.lang == ("zh-CN" if route.startswith("/zh") else "en"), route
    assert p.h1 == 1, (route, p.h1)
    if p.noindex: continue
    assert len(p.canonical) == 1 and p.canonical[0].rstrip("/") == (SITE+route).rstrip("/"), (route,p.canonical)
    assert p.title and p.title not in titles, (route,p.title)
    titles.add(p.title)
    assert p.description, route
    assert schema_type(p,"WebSite") and schema_type(p,"Organization"), route
    is_article = "/articles/" in route
    if is_article:
        articles = schema_type(p,"Article")
        assert len(articles) == 1, route
        a = articles[0]
        assert a["mainEntityOfPage"]["@id"] == SITE+route and a["author"]["name"] == "LentivirusVector.com editorial team", route
    if is_article or route.startswith(("/directory/", "/tools", "/glossary", "/companies/")) or route in ("/tracker","/articles","/zh/articles","/intelligence"):
        b = schema_type(p,"BreadcrumbList")
        assert len(b) == 1 and b[0]["itemListElement"][-1]["item"] == SITE+route, route
        for crumb in b[0]["itemListElement"]:
            target = urlsplit(crumb["item"]).path or "/"
            assert target in pages, (route,target)
for entry in entries:
    u = entry.findtext("{*}loc")
    route = urlsplit(u).path or "/"
    if route in ("/","/zh","/articles","/zh/articles") or "/articles/" in route:
        path = route.removeprefix("/zh").rstrip("/")
        languages = {"en": SITE+path, "zh-CN": SITE+"/zh"+path, "x-default": SITE+path}
        assert pages[route].alternates == languages, route
        assert {x.get("hreflang"):x.get("href") for x in entry.findall("{*}link")} == languages, route
assert all(pages[route].noindex for route in ["/thank-you"])
print(f"Validated {len(pages)} rendered pages, {len(urls)} indexable sitemap URLs, unique titles, canonical tags, breadcrumbs, structured data and reciprocal language alternates.")
