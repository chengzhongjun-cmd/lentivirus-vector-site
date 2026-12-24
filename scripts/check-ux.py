"""Smoke test key navigation and conversion paths on rendered production HTML."""
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(".next/server/app")
KIT = "https://app.kit.com/forms/9425467/subscriptions"

class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.links = []
        self.ids = []
        self.forms = []
        self.labels = []
        self.feed(path.read_text())

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "a":
            self.links.append(attrs.get("href"))
        if tag == "form":
            self.forms.append(attrs.get("action"))
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if "aria-label" in attrs:
            self.labels.append(attrs["aria-label"])

def read(route):
    return Page(ROOT / ("index.html" if route == "/" else route.strip("/") + ".html"))

for route in ("/", "/zh", "/tracker", "/articles/lvv-downstream-purification-platforms", "/zh/articles/lvv-downstream-purification-platforms"):
    page = read(route)
    assert page.forms.count(KIT) == 1, route
    assert page.ids.count("newsletter") == 1, route
    assert "#newsletter" in page.links, route
    assert any(l in page.labels for l in ("Mobile navigation", "移动导航")), route
    for href in ("/tracker", "/directory/lentiviral-vector-cdmo", "/tools", "/collaborate"):
        assert href in page.links, (route, href)

for route in ("/", "/zh"):
    page = read(route)
    assert any(l in page.labels for l in ("Topic", "主题")), route
    for href in ("/tools/lvv-cogs-calculator", "/tools/cdmo-scorecard", "/collaborate?type=sponsorship"):
        assert href in page.links, (route, href)
assert "/collaborate?type=directory" in read("/directory/lentiviral-vector-cdmo").links
print("Validated navigation, article/topic filters markup, newsletter and commercial inquiry routes.")
