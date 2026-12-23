"""Build the standalone Claude Frontend Style package from Nebula sources."""

import argparse
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1] / "references" / "claude-classic"
FILES = (
    "SKILL.md",
    "README.md",
    "LICENSE",
    "references/design-system.md",
    "references/development-standards.md",
    "assets/design-system-demo.html",
)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    if args.output.suffix != ".skill":
        parser.error("Output must end in .skill")
    sources = {
        name: (ROOT / ("SKILL.md.in" if name == "SKILL.md" else name)).read_bytes()
        for name in FILES
    }
    with ZipFile(args.output, "x") as package:
        for name, content in sources.items():
            entry = ZipInfo("claude-frontend-style/" + name)
            entry.external_attr = 0o100644 << 16
            package.writestr(entry, content, compress_type=ZIP_DEFLATED)


if __name__ == "__main__":
    main()
