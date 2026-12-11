"""Parse every snippet file with Python's ast module.

Usage: python scripts/check_python.py <dir>
Exits non-zero when any file fails to parse.
"""

import ast
import pathlib
import sys

directory = pathlib.Path(sys.argv[1])
files = sorted(directory.glob("*.py"))
failed = 0

for path in files:
    try:
        ast.parse(path.read_text(encoding="utf-8"), filename=path.name)
    except SyntaxError as error:
        failed += 1
        print(f"FAIL {path.stem}: {error.msg} (line {error.lineno})")

print(f"python: parsed {len(files) - failed}/{len(files)} snippet files")
sys.exit(1 if failed else 0)
