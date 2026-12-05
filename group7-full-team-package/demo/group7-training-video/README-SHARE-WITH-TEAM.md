# Group 7 — What to share with your team

## Quick share (email / Teams)

Attach **both**:

1. `group7-full-team-package.zip` (from `output/`)
2. `group7-team-user-guide.html` (from `output/` — teammates can print to PDF via browser)

Optional training materials (this folder):

| File | Use |
|------|-----|
| **`group7-live-demo-guided.html`** (open via **localhost** in `demo/`) | **Live demo step-by-step + 粵語旁白** — real dashboard in iframe, 7 steps with voice |
| **`group7-team-training-movie.html`** | Slides + subtitles + 粵語/English audio (no live app) |
| `group7-team-training-slides.html` | Manual slideshow + audio picker |
| `group7-demo-training-vo-en.mp3` | English voiceover (~2 min) — import into Teams, Loom, or CapCut |
| `group7-demo-training-vo-yue.mp3` | **粵語旁白**（同上內容）— 配合同套簡報使用 |
| `group7-demo-training-vo-yue.txt` | 粵語 TTS 文稿（含停頓標記） |
| `storyboard.html` | Production doc for Descript / editor (bilingual scenes + Descript prompts) |

## Making a shareable MP4 file

**Fast path:** Open **`group7-team-training-movie.html`** → Fullscreen → Play (粵語 or English) → screen-record with **QuickTime → New Screen Recording** (~2 min). Upload MP4 to Teams/SharePoint.

**Note:** There is no pre-rendered `.mp4` in the folder yet (ffmpeg not on this Mac). The HTML player *is* the visual training; MP4 is one screen capture away.

**Polished path:** Use `storyboard.html` scene prompts + screen recording of the live demo at `localhost:8765`, then edit in Descript or Clipchamp.

**Automated path (optional):** Ask Cursor to run the **remotion-onboarding-video** skill with 5 slide images + this MP3 for a rendered MP4.

## One-line for teammates

> Unzip the package → run `start-demo-mac.command` or `start-demo-windows.bat` in `demo/` → open `http://localhost:8765/group7-monthly-absence-report-prototype.html` (do **not** double-click the HTML).