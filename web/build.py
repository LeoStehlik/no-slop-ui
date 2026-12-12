"""Generate the public HTML and sitemap using the Python standard library."""
from html import escape
import json
from pathlib import Path
from string import Template
import sys

SRC = Path(__file__).resolve().parent
SITE = SRC.parent / "site"
ROOT = "https://no-slop-ui.dev"
PAGES = {
    "release": (
        "/", "Release queue", "No Slop UI — Frontend design skill for Claude Code and Codex",
        "Fix generic AI-generated UI with a free design skill. Compare the same working app before and after a review, then copy the prompt or install No Slop UI.",
    ),
    "dashboard": (
        "/dashboard-ui-review/", "Dashboard", "Dashboard UI review — Cards vs. a table | No Slop UI",
        "See when a dashboard needs a table instead of metric cards. Compare two layouts, test long labels and copy a review prompt for your coding agent.",
    ),
    "invite": (
        "/invite-form-design/", "Invite form", "Invite form design — Show roles and permissions | No Slop UI",
        "Compare two workspace invite forms. Make the recipient, role and permissions clear before sending, then test long emails and role changes on mobile.",
    ),
    "empty": (
        "/empty-state-design/", "Empty state", "Empty state design — No data, no results or an error? | No Slop UI",
        "See before and after examples of empty state UX copy. Give users a useful next action for a new workspace, a filtered list or a failed request.",
    ),
    "guide": (
        "/fix-ai-generated-ui/", "", "How to fix generic AI-generated UI in Claude Code and Codex",
        "Use this UI review prompt and worked example to fix AI slop in a dashboard. Compare screenshots, test real tasks and check mobile layouts before shipping.",
    ),
}


def render(key):
    path, _, title, description = PAGES[key]
    canonical = ROOT + path
    data = json.loads((SRC / (key + ".json")).read_text())
    prompt = data.pop("prompt")
    if key in ("release", "guide"):
        content = (SRC / (key + ".html")).read_text()
        image, alt = "comparison", "The release queue before and after a UI review."
    else:
        content = Template((SRC / "comparison.html").read_text()).substitute(data)
        image, alt = key, data["heading"]

    links = []
    aliases = {}
    for name, (route, label, *_) in PAGES.items():
        if label:
            current = ' aria-current="page"' if name == key else ""
            links.append(f'<a href="{route}"{current}>{label}</a>')
            if name != "release":
                aliases["#" + name] = route
    legacy = ""
    if key == "release":
        legacy = (
            '<script>const oldLinks = ' + json.dumps(aliases) + '\n'
            'if (oldLinks[location.hash]) location.replace(oldLinks[location.hash] + location.search)</script>\n'
        )
    website = {"@type": "WebSite", "name": "No Slop UI", "url": ROOT + "/"}
    page = {"@type": "WebPage", "name": title, "description": description,
            "url": canonical, "isPartOf": website}
    schema = {"@context": "https://schema.org", "@graph": [website, page] if key == "release" else [page]}
    more = SRC / (key + "-checks.html")
    guide = '<a class="guide-link" href="/fix-ai-generated-ui/">How to fix generic AI-generated UI in Claude Code and Codex →</a>'
    return Template((SRC / "page.html").read_text()).substitute(
        title=escape(title), description=escape(description), canonical=canonical,
        image=ROOT + "/" + image + ".png", alt=escape(alt), kind="website",
        schema=json.dumps(schema, ensure_ascii=False), legacy=legacy, nav="".join(links),
        content=content, prompt=escape(prompt), guide=guide if key != "guide" else "",
        checks=more.read_text() if more.exists() else "",
        projects=(SRC / "projects.html").read_text() if key == "release" else "",
    )


def main():
    outputs = {}
    locations = []
    for key, (route, *_) in PAGES.items():
        outputs[SITE / route.strip("/") / "index.html"] = render(key)
        locations.append("  <url><loc>" + ROOT + route + "</loc></url>")
    outputs[SITE / "sitemap.xml"] = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(locations) + "\n</urlset>\n"
    )
    for dest, text in outputs.items():
        if "--check" in sys.argv:
            if not dest.exists() or dest.read_text() != text:
                sys.exit(f"Regenerate {dest.name} with python3 web/build.py")
        else:
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_text(text)


if __name__ == "__main__":
    main()
