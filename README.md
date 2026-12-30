# MacroPilot

A static, installable nutrition planner and food diary.

## Update the existing site
1. In the app, tap Export backup first.
2. Open your existing Macropilot repository, then Add file > Upload files.
3. Upload index.html, calc.js, sw.js and README.md (test.js is optional), then Commit changes.
4. Wait a few minutes, open the site, then close and reopen it (or reload twice).

`node test.js` runs the calculator tests.

## Install on iPhone
1. Open the published URL in Safari.
2. Tap Share.
3. Choose **Add to Home Screen**.
4. Tap **Add**.

## Notes
- Your diary and personal foods are stored in browser local storage on your device; they are not committed to GitHub.
- Export a JSON backup from Targets & backup regularly.
- The public app source does not contain your personal food diary.
- Online food search uses Open Food Facts. Product nutrition may be incomplete or inaccurate; verify packet labels.
- This is a prototype, not a clinical nutrition tool.
