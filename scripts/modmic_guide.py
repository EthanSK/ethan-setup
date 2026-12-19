"""Generate the GitHub guide and bundle only reviewed public source for Pages."""
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
GUIDE = ROOT / "modmic/README.md"
FILES = ("README.md", "build.sh", "main.swift", "modmic-idle.swift", "modmic-test.swift",
         "modmic-usb.c", "modmic-usb.h", "audio-control-input.plist")


def gear_data():
    """Share the project names and destinations between the room and the downloadable guide."""
    docs = ROOT / "docs"
    projects = json.loads((docs / "projects.json").read_text())
    websites = json.loads((docs / "project-websites.json").read_text())
    apps = {p["setupApp"]: p for p in projects if "setupApp" in p}
    gear = json.loads((docs / "gear.json").read_text())
    setup = next(item["microphoneSetup"] for item in gear if item["id"] == "modmic")
    for link in setup["links"]:
        if "setupApp" in link:
            app = apps[link.pop("setupApp")]
            link.update(label=app["name"], url=websites[app["repository"]])
    for group in ("sections", "workflow", "helper"):
        for section in setup[group]:
            section["text"] = section["text"].replace("__COMMANDS_NAME__", apps["commands"]["name"])
    return gear


def markdown():
    gear = gear_data()
    item = next(entry for entry in gear if entry["id"] == "modmic")
    setup = item["microphoneSetup"]
    parts = ["# " + item["name"] + " on a Mac",
             "<!-- Generated from docs/gear.json by scripts/modmic_guide.py. -->",
             "[Illustrated setup](https://ethansk.github.io/ethan-setup/#microphone) · "
             "[Download the Mac helper source](https://ethansk.github.io/ethan-setup/modmic.zip)"]
    for section in setup["sections"]:
        parts.extend(["## " + section["title"], section["text"]])
    parts.extend(["## Set it up", "\n".join(f"{i}. {step}" for i, step in enumerate(setup["steps"], 1))])
    for group in ("workflow", "helper"):
        for section in setup[group]:
            parts.extend(["## " + section["title"], section["text"]])
            if "command" in section:
                parts.append("```sh\n" + section["command"] + "\n```")
    parts.extend(["## Links", " · ".join(f"[{link['label']}]({link['url']})" for link in setup["links"])])
    return "\n\n".join(parts) + "\n"


def source_archive():
    if GUIDE.read_text() != markdown():
        raise ValueError("Outdated ModMic guide. Run python3 scripts/modmic_guide.py")
    result = BytesIO()
    with ZipFile(result, "w") as archive:
        for name in (*FILES, "LICENSE", "LICENSING.md", "licensing/NO-SALE-TERMS.txt"):
            source = (GUIDE.parent if name in FILES else ROOT) / name
            if source.is_symlink():
                raise ValueError(f"Unexpected link: {name}")
            archive.writestr(ZipInfo("modmic/" + name), source.read_bytes())
    return result.getvalue()


if __name__ == "__main__":
    GUIDE.write_text(markdown())
