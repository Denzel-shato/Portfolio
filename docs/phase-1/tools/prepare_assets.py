"""Export selected, genuine demo captures as lossless WebP. Never contacts live apps."""
import argparse, hashlib, json
from pathlib import Path
from PIL import Image, ImageChops, __version__ as pillow_version

SOURCES = {
    "support-desk": ("Denzel-shato/ai-support-desk", 47196208700, 15770623648, "cbcc5ea814e6bcbc7feea2f97d235efaf183668b"),
    "taskly": ("Denzel-shato/taskly", 47199393289, 15770529863, "4ac55d70bb53f00dfe653ebb6321f1b743f42a1b"),
    "chatflow": ("Denzel-shato/Chatflow-", 47199399285, 15772390619, "19a34cd38df6299d33d022e10ea7b2a637b7b690"),
}
# (source basename, output basename, optional crop rectangle in original pixels)
SELECTION = {
    "support-desk": [
        ("SD-00-overview-desktop",), ("SD-00-overview-mobile",),
        ("SD-01-blocked-reply-desktop",), ("SD-01-blocked-reply-mobile-detail",),
        ("SD-01-blocked-reply-desktop-full", "SD-01-escalation-reason-desktop-crop", (2072, 1784, 2848, 2608)),
        ("SD-01-blocked-reply-mobile-full", "SD-01-escalation-reason-mobile-crop", (0, 5360, 780, 6240)),
        ("SD-02-escalations-desktop",), ("SD-02-escalations-mobile",),
        ("SD-03-knowledge-desktop",), ("SD-03-knowledge-mobile-detail",),
        ("SD-04-delivery-unknown-desktop",), ("SD-04-delivery-unknown-mobile-detail",),
    ],
    "taskly": [(f"{name}-{view}",) for name in ("TK-00-agency-overview", "TK-01-project", "TK-02-invoice", "TK-03-client-portal") for view in ("desktop", "mobile")],
    "chatflow": [("CF-01-conversation-desktop",), ("CF-01-conversation-mobile",), ("CF-02-incoming-call-mobile",), ("CF-03-call-history-mobile",)],
}

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, required=True, help="Parent of support-desk-captures, taskly-captures, chatflow-captures")
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    inventory = {"format": "WebP lossless; original pixel resolution except labeled crops", "encoder": f"Pillow {pillow_version}", "data": "Synthetic demo data. Genuine app renders. Not proof of live delivery, live video calling or production security.", "sources": {}, "files": []}
    for project, selections in SELECTION.items():
        repo, run, artifact, commit = SOURCES[project]
        directory = args.source / (project + "-captures")
        source_manifest = json.loads((directory / "manifest.json").read_text())
        if not source_manifest.get("complete") or source_manifest.get("sourceCommit") != commit:
            raise ValueError(f"Unexpected or incomplete capture source: {project}")
        files = {f["file"]: f for f in source_manifest["files"]}
        inventory["sources"][project] = {"repository": repo, "run": run, "artifact": artifact, "commit": commit, "capturedAt": source_manifest["capturedAt"], "fixtureClock": source_manifest["fixtureClock"], "originalCount": len(files)}
        for selection in selections:
            name = selection[0]
            output_name = selection[1] if len(selection) > 1 else name
            crop = selection[2] if len(selection) > 2 else None
            source = directory / (name + ".png")
            if source.name not in files:
                raise ValueError(f"Unlisted capture: {source.name}")
            with Image.open(source) as loaded:
                im = loaded.convert("RGB")
            if crop:
                x0, y0, x1, y1 = crop
                if not (0 <= x0 < x1 <= im.width and 0 <= y0 < y1 <= im.height):
                    raise ValueError(f"Crop outside source: {source.name}")
                im = im.crop(crop)
            destination = args.output / (output_name + ".webp")
            im.save(destination, "WEBP", lossless=True, method=6, exact=True)
            with Image.open(destination) as decoded:
                if decoded.size != im.size or ImageChops.difference(im, decoded.convert("RGB")).getbbox():
                    raise ValueError(f"Pixels changed: {destination.name}")
            inventory["files"].append({"file": destination.name, "project": project, "source": source.name, "sourceSha256": digest(source), "sha256": digest(destination), "width": im.width, "height": im.height, "bytes": destination.stat().st_size, "crop": list(crop) if crop else None})
    (args.output / "manifest.json").write_text(json.dumps(inventory, indent=2) + "\n")
    total = sum(f["bytes"] for f in inventory["files"])
    print(f"Verified {len(inventory['files'])} lossless WebP images, {total:,} bytes")

if __name__ == "__main__":
    main()
