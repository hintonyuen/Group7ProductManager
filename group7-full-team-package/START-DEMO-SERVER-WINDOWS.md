# Start the demo on Windows

## 1. Unzip

Unzip `group7-full-team-package.zip` (e.g. to Downloads).

## 2. Open Command Prompt or PowerShell

Start menu → type **cmd** or **PowerShell** → Enter.

## 3. Go to the `demo` folder

Example (adjust if your unzip path differs):

```text
cd %USERPROFILE%\Downloads\group7-full-team-package\demo
```

PowerShell:

```powershell
cd $env:USERPROFILE\Downloads\group7-full-team-package\demo
```

## 4. Start the server

```text
py -m http.server 8765
```

If `py` is not recognized:

```text
python -m http.server 8765
```

Leave this window **open** while using the demo.

## 5. Open the dashboard

In **Chrome** or **Edge**:

```text
http://localhost:8765/group7-monthly-absence-report-prototype.html
```

## Python not installed?

1. Download Python 3 from https://www.python.org/downloads/
2. Run installer → check **Add python.exe to PATH**
3. Open a **new** Command Prompt and repeat steps 3–5

## Full features need HTTP

Quick links, statistics chart, and CSV-from-disk **do not work** if you only double-click the `.html` file (`file://`).

See `TROUBLESHOOTING.md` and `install/group7-cursor-skill-installation-guide.pdf`.