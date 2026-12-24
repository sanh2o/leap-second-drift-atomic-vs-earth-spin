#!/usr/bin/env python3
"""Generate web/data/study.json for leap-second-drift-atomic-vs-earth-spin."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "leap-sec-v1",
  "eras": [
    {
      "id": "c1",
      "label": "1 century (100 yr)",
      "cy": 1
    },
    {
      "id": "c5",
      "label": "5 centuries (500 yr)",
      "cy": 5
    },
    {
      "id": "c10",
      "label": "1 millennium (1,000 yr)",
      "cy": 10
    },
    {
      "id": "c20",
      "label": "2 millennia (Roman → now)",
      "cy": 20
    },
    {
      "id": "c30",
      "label": "3 millennia (Babylonian)",
      "cy": 30
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
