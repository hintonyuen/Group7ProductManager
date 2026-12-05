window.STORYBOARD = {
  "meta": {
    "title": {
      "en": "Group 7 Workforce Attendance Hub \u2014 Training video storyboard",
      "zh": "Group 7 \u51fa\u52e4\u5100\u8868\u677f \u2014 \u57f9\u8a13\u5f71\u7247\u5206\u93e1"
    },
    "source": "Written for group7-full-team-package handoff",
    "duration": "~2:30",
    "notes": "Screen-record demo/ folder while playing VO, or use Descript prompts per scene."
  },
  "scenes": [
    {
      "id": 1,
      "time": "0:00\u20130:20",
      "en": {
        "goal": "Welcome and scope",
        "narration": "Welcome to the Workforce Attendance Hub training. This is a Group 7 workshop prototype with synthetic October 2026 data. It is for review and learning only, not production use.",
        "ttsScript": "",
        "visual": "Title card: navy background, gold rule, product name. Cut to facilitator smiling or company logo.",
        "onScreen": "Workforce Attendance Hub \u00b7 Workshop demo",
        "asset": "slide-01-title.png",
        "risk": "State clearly: sample data only."
      },
      "zh": {
        "goal": "\u6b61\u8fce\u8207\u8aaa\u660e\u7bc4\u570d",
        "narration": "\u6b61\u8fce\u53c3\u52a0 Workforce Attendance Hub \u57f9\u8a13\u3002\u9019\u662f Group 7 \u5de5\u4f5c\u574a\u539f\u578b\uff0c\u4f7f\u7528 2026 \u5e74 10 \u6708\u793a\u7bc4\u8cc7\u6599\uff0c\u53ea\u4f9b\u8a55\u5be9\u8207\u5b78\u7fd2\uff0c\u975e\u6b63\u5f0f\u7cfb\u7d71\u3002",
        "ttsScript": "",
        "visual": "\u6a19\u984c\u5361\uff1a\u6df1\u85cd\u5e95\u3001\u91d1\u8272\u7dda\u689d\u3001\u7522\u54c1\u540d\u7a31\u3002",
        "onScreen": "\u51fa\u52e4\u96c6\u4e2d\u5e73\u53f0 \u00b7 \u5de5\u4f5c\u574a\u793a\u7bc4",
        "asset": "slide-01-title.png",
        "risk": "\u5fc5\u9808\u8aaa\u660e\u70ba\u793a\u7bc4\u8cc7\u6599\u3002"
      }
    },
    {
      "id": 2,
      "time": "0:20\u20130:45",
      "en": {
        "goal": "One zip, one rule",
        "narration": "Everyone gets the same zip file: group7-full-team-package. Unzip it anywhere. Here is the one rule: do not double-click the dashboard HTML. That breaks the statistics chart and quick links. You must start the local demo server first.",
        "ttsScript": "",
        "visual": "Show zip in Finder/Explorer; red X over double-click on HTML; green check on start-demo script.",
        "onScreen": "Do NOT file:// \u2014 use localhost",
        "asset": "slide-02-one-rule.png",
        "risk": "Emphasize file versus http."
      },
      "zh": {
        "goal": "\u540c\u4e00 zip \u8207\u552f\u4e00\u5b88\u5247",
        "narration": "\u6240\u6709\u4eba\u90fd\u7528\u540c\u4e00\u500b group7-full-team-package \u58d3\u7e2e\u6a94\u3002\u89e3\u58d3\u5373\u53ef\u3002\u552f\u4e00\u5b88\u5247\uff1a\u4e0d\u8981\u96d9\u64ca\u5100\u8868\u677f HTML\uff0c\u5426\u5247\u7d71\u8a08\u5716\u8207\u5feb\u901f\u9023\u7d50\u6703\u5931\u6548\u3002\u8acb\u5148\u555f\u52d5\u672c\u6a5f\u793a\u7bc4\u4f3a\u670d\u5668\u3002",
        "ttsScript": "",
        "visual": "\u793a\u7bc4 zip\uff1bHTML \u96d9\u64ca\u6253\u53c9\uff1b\u555f\u52d5\u8173\u672c\u6253\u52fe\u3002",
        "onScreen": "\u52ff\u7528 file://\uff0c\u8acb\u7528 localhost",
        "asset": "slide-02-one-rule.png",
        "risk": "\u5f37\u8abf http \u8207 file \u5206\u5225\u3002"
      }
    },
    {
      "id": 3,
      "time": "0:45\u20131:10",
      "en": {
        "goal": "Mac and Windows start",
        "narration": "Open the demo folder. On Mac, double-click start-demo-mac.command. On Windows, double-click start-demo-windows.bat. Keep that window open. In your browser, open localhost port 8765, then group7-monthly-absence-report-prototype dot html.",
        "ttsScript": "",
        "visual": "Split screen: Mac Terminal + Windows cmd; browser address bar highlight.",
        "onScreen": "http://localhost:8765/group7-monthly-absence-report-prototype.html",
        "asset": "slide-03-start-server.png",
        "risk": "Server must run from demo folder."
      },
      "zh": {
        "goal": "Mac / Windows \u555f\u52d5",
        "narration": "\u6253\u958b demo \u8cc7\u6599\u593e\u3002Mac \u96d9\u64ca start-demo-mac.command\uff1bWindows \u96d9\u64ca start-demo-windows.bat\u3002\u8996\u7a97\u8981\u4fdd\u6301\u958b\u555f\u3002\u700f\u89bd\u5668\u958b\u555f localhost 8765 \u53ca\u5100\u8868\u677f\u7db2\u5740\u3002",
        "ttsScript": "",
        "visual": "\u5206\u5c4f\uff1aMac \u8207 Windows \u7d42\u7aef\uff1b\u700f\u89bd\u5668\u7db2\u5740\u5217\u3002",
        "onScreen": "localhost:8765 \u5100\u8868\u677f\u7db2\u5740",
        "asset": "slide-03-start-server.png",
        "risk": "\u4f3a\u670d\u5668\u9808\u5728 demo \u76ee\u9304\u555f\u52d5\u3002"
      }
    },
    {
      "id": 4,
      "time": "1:10\u20131:50",
      "en": {
        "goal": "Sign-in and roles",
        "narration": "Sign in with a demo account. HR Admin uses hr at demo dot local, password demo123. HR loads demo data on demand. Department heads sign in with their department email \u2014 data loads automatically. Try Dashboard criteria, download CSV, View statistics chart, and the quick links ticker after sign-in. Allow pop-ups for localhost if the chart window is blocked.",
        "ttsScript": "",
        "visual": "Screen recording: login, HR Load demo, dept head dashboard, chart popup, ticker scroll.",
        "onScreen": "Demo logins table",
        "asset": "screen-recording-dashboard.mp4",
        "risk": "Do not share real employee data in recordings."
      },
      "zh": {
        "goal": "\u767b\u5165\u8207\u89d2\u8272",
        "narration": "\u7528\u793a\u7bc4\u5e33\u865f\u767b\u5165\u3002HR \u7ba1\u7406\u54e1\u8f09\u5165\u793a\u7bc4\u8cc7\u6599\uff1b\u90e8\u9580\u4e3b\u7ba1\u767b\u5165\u5f8c\u81ea\u52d5\u8f09\u5165\u3002\u53ef\u8a66\u7be9\u9078\u3001\u4e0b\u8f09 CSV\u3001\u7d71\u8a08\u5716\u8207\u5feb\u901f\u9023\u7d50\uff1b\u82e5\u5f48\u51fa\u8996\u7a97\u88ab\u64cb\uff0c\u8acb\u5141\u8a31 localhost \u5f48\u51fa\u3002",
        "ttsScript": "",
        "visual": "\u9304\u5c4f\uff1a\u767b\u5165\u3001HR \u8f09\u5165\u3001\u4e3b\u7ba1\u6aa2\u8996\u3001\u5716\u8868\u3001\u8dd1\u99ac\u71c8\u3002",
        "onScreen": "\u793a\u7bc4\u5e33\u865f\u8868",
        "asset": "screen-recording-dashboard.mp4",
        "risk": "\u9304\u5f71\u52ff\u7528\u771f\u5be6\u54e1\u5de5\u8cc7\u6599\u3002"
      }
    },
    {
      "id": 5,
      "time": "1:50\u20132:30",
      "en": {
        "goal": "Help and close",
        "narration": "If something fails, check you are on localhost not file colon slash slash, the server is running from the demo folder, and you are signed in for the ticker. Read TROUBLESHOOTING in the zip, or the team user guide HTML. Optional: install the Cursor skill for Agent help. Thanks for exploring the hub \u2014 send your feedback to the product team.",
        "ttsScript": "",
        "visual": "Checklist animation; end card with contact / feedback.",
        "onScreen": "Need help? \u2192 User guide + TROUBLESHOOTING.md",
        "asset": "slide-05-close.png",
        "risk": "Point to official package only."
      },
      "zh": {
        "goal": "\u652f\u63f4\u8207\u7d50\u5c3e",
        "narration": "\u82e5\u51fa\u554f\u984c\uff0c\u8acb\u78ba\u8a8d\u4f7f\u7528 localhost\u3001\u4f3a\u670d\u5668\u5728 demo \u76ee\u9304\u3001\u5e76\u5df2\u767b\u5165\u4ee5\u986f\u793a\u5feb\u901f\u9023\u7d50\u3002\u53ef\u67e5 zip \u5167 TROUBLESHOOTING \u6216\u5718\u968a\u4f7f\u7528\u6307\u5357\u3002\u53ef\u9078\u64c7\u5b89\u88dd Cursor skill \u6c42\u52a9 Agent\u3002\u611f\u8b1d\u8a66\u7528\uff0c\u6b61\u8fce\u56de\u994b\u7522\u54c1\u5718\u968a\u3002",
        "ttsScript": "",
        "visual": "\u6aa2\u67e5\u6e05\u55ae\uff1b\u7d50\u5c3e\u5361\u3002",
        "onScreen": "\u5354\u52a9 \u2192 \u4f7f\u7528\u6307\u5357",
        "asset": "slide-05-close.png",
        "risk": "\u50c5\u6307\u5411\u5b98\u65b9\u5957\u4ef6\u3002"
      }
    }
  ],
  "columns": {
    "en": [
      "Scene",
      "Time",
      "Goal",
      "Narration",
      "MiniMax TTS",
      "Visual",
      "On-Screen Text",
      "Asset",
      "Risk Check",
      "Descript Prompt (copy & paste)"
    ],
    "zh": [
      "\u5834\u666f",
      "\u6642\u9593",
      "\u76ee\u6a19",
      "\u65c1\u767d",
      "MiniMax \u5408\u6210\u7a3f",
      "\u756b\u9762",
      "\u87a2\u5e55\u6587\u5b57",
      "\u7d20\u6750",
      "\u98a8\u96aa\u6aa2\u67e5",
      "Descript \u63d0\u793a\u8a5e\uff08\u8907\u88fd\u8cbc\u4e0a\uff09"
    ]
  }
};
