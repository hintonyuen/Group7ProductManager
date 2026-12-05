# Start the Group 7 demo (fix 404)

Port **8765** must serve **this `demo` folder** (the folder that contains this file).

```bash
cd demo
python3 -m http.server 8765
```

Open:

**http://localhost:8765/group7-monthly-absence-report-prototype.html**

If you see **404**, you started the server in the wrong directory (use `demo`, not the zip root).

**Do not** rely on double-click / `file://` for the full build — quick links, statistics chart, and disk CSV load require `http://localhost`.

**Windows:** see **START-DEMO-SERVER-WINDOWS.md** in the zip root (`py -m http.server 8765`).

See **TROUBLESHOOTING.md** if features still fail.