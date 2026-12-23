"""Check that every built article has one working-form markup block before its footer."""
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(".next/server/app")
ACTION = "https://app.kit.com/forms/9425467/subscriptions"

class ArticlePage(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.events = []
        self.ids = []
        self.forms = []
        self.current_form = None
        self.feed(path.read_text())

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "form" and attrs.get("action") == ACTION:
            self.current_form = {"attrs": attrs, "inputs": [], "labels": [], "buttons": []}
            self.forms.append(self.current_form)
            self.events.append("newsletter")
        if self.current_form is not None:
            if tag == "input":
                self.current_form["inputs"].append(attrs)
            elif tag == "label":
                self.current_form["labels"].append(attrs)
            elif tag == "button":
                self.current_form["buttons"].append(attrs)

    def handle_endtag(self, tag):
        if tag == "form":
            self.current_form = None
        elif tag == "main":
            self.events.append("main-end")
        elif tag == "footer":
            self.events.append("footer-end")

english = list((ROOT / "(en)" / "articles").rglob("*.html"))
if not english:
    english = list((ROOT / "articles").rglob("*.html"))
chinese = list((ROOT / "zh" / "articles").rglob("*.html"))
assert english and chinese, "No built article pages found; run npm run build first."
assert {p.stem for p in english} == {p.stem for p in chinese}
for path in english + chinese:
    page = ArticlePage(path)
    assert len(page.forms) == 1, path
    assert page.ids.count("newsletter") == 1, path
    assert page.ids.count("newsletter-email") == 1, path
    assert page.events.index("main-end") < page.events.index("newsletter") < page.events.index("footer-end"), path
    form = page.forms[0]
    assert form["attrs"].get("method", "").lower() == "post", path
    assert any(i.get("name") == "email_address" and i.get("type") == "email" and "required" in i for i in form["inputs"]), path
    assert any(i.get("for") == "newsletter-email" for i in form["labels"]), path
    assert any(i.get("type") == "submit" for i in form["buttons"]), path
print(f"Validated {len(english)} English articles and {len(chinese)} Chinese summaries.")
