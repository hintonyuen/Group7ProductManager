#!/bin/bash
# Group 7 — step-by-step live demo (slides + 粵語 voice + real dashboard)
cd "$(dirname "$0")"
PORT=8765
GUIDED="http://localhost:${PORT}/group7-live-demo-guided.html"
if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 not found. Install from https://www.python.org/downloads/"
  read -r -p "Press Enter to close..."
  exit 1
fi
echo ""
echo "Opening LIVE demo guide in your browser..."
echo "  $GUIDED"
echo ""
echo "Keep this window open. Press Ctrl+C to stop."
echo ""
(sleep 1 && open "$GUIDED") &
python3 -m http.server "$PORT"