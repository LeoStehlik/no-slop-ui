"""Write the public star count for the website. Run hourly as an unprivileged user."""
import json
import os
import tempfile
import time
from pathlib import Path
from urllib.request import Request, urlopen

repo = "LeoStehlik/no-slop-ui"
directory = Path(os.environ["CACHE_DIRECTORY"])
request = Request(
    "https://api.github.com/repos/" + repo,
    headers={"Accept": "application/vnd.github+json", "User-Agent": "no-slop-ui.dev"},
)
with urlopen(request, timeout=15) as response:
    data = json.load(response)
stars = data.get("stargazers_count")
if data.get("full_name") != repo or type(stars) is not int or stars < 0:
    raise ValueError("Unexpected GitHub repository response")
with tempfile.NamedTemporaryFile(mode="w", dir=directory, delete=False) as tmp:
    json.dump({"stars": stars, "checked": int(time.time())}, tmp)
    tmp.write("\n")
os.chmod(tmp.name, 0o644)
os.replace(tmp.name, directory / "stars.json")
