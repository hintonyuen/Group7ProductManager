# Group 7 demo — why ticker or statistics chart “don’t work”

## Checklist (most common first)

### 1. Opened the HTML by double-click (`file://`) instead of local server

**Symptoms:** Ticker links 404 or blank; statistics chart window empty; HR “Load demo” may not load CSVs from disk.

**Fix:**

**Mac:**

```bash
cd demo
python3 -m http.server 8765
```

**Windows (Command Prompt):**

```text
cd %USERPROFILE%\Downloads\group7-full-team-package\demo
py -m http.server 8765
```

Browser (all): `http://localhost:8765/group7-monthly-absence-report-prototype.html`

See **START-DEMO-SERVER-WINDOWS.md** for Python install on Windows.

---

### 2. Quick links — must be signed in

**Fix:** Quick links ticker appears after **sign-in** (HR or dept head). Links need all `demo/*.html` sample pages in the same folder as the dashboard.

---

### 3. Server started in the wrong folder

**Symptoms:** Main page 404, or ticker/chart pages missing.

**Fix:** Terminal `cd` must be the **`demo`** folder that contains:

- `group7-monthly-absence-report-prototype.html`
- `group7-attendance-statistics-chart.html`
- `group7-dining-food-menu-sample.html`
- (and the other sample pages)

Not the zip root, not only `cursor-skill/`.

---

### 4. Incomplete install (HTML only from Cursor skill)

**Symptoms:** Chart or menu links open blank — files not on disk.

**Fix:** Use full **`group7-full-team-package.zip`** and keep all files under `demo/` together.

---

### 5. Statistics chart — no data yet

**Symptoms:** Button disabled or “no rows” message.

**Fix:**

- **HR:** Load demo data (or import staff + attendance), register must show rows.
- **Dept head:** Wait for auto-load after sign-in; if empty, HR data path failed (see #1).

---

### 6. Statistics chart — pop-up blocked

**Symptoms:** Nothing opens when clicking **View statistics chart**.

**Fix:** Allow pop-ups for `localhost` in the browser.

---

### 7. Extracted HTML from SKILL.md only (embedded block)

Embedded single-file works for basic login/table; **ticker sample pages and chart helper page are separate files** in `demo/`. Use the full zip for full features.