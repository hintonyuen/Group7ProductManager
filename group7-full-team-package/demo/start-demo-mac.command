#!/bin/bash
# Double-click on Mac (or run in Terminal). Keep this window open while using the demo.
cd "$(dirname "$0")"
PORT=8765
HUB="http://localhost:${PORT}/group7-team-share.html"
URL="http://localhost:${PORT}/group7-monthly-absence-report-prototype.html"
GUIDED="http://localhost:${PORT}/group7-live-demo-guided.html"
echo ""
echo "Group 7 demo server"
echo "==================="
echo "Team share (all components — recommended):"
echo "  $HUB"
echo "Step-by-step LIVE demo:"
echo "  $GUIDED"
echo "Dashboard only:"
echo "  $URL"
echo ""
echo "Press Ctrl+C to stop the server."
echo ""
if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 not found. Install from https://www.python.org/downloads/"
  read -r -p "Press Enter to close..."
  exit 1
fi
python3 -m http.server "$PORT"