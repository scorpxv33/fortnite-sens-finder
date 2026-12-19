# Fortnite Sens Finder for Windows and Linux

Browse eight Fortnite mouse profiles, preview targeting and scope values, and save favorites. Select a player to see the percentages to enter manually in Fortnite. DPI is shown for reference only.

![Player gallery](preview.png)

Download the repository using **Code → Download ZIP**, extract it, then open the **dist** folder. No build is required.

**Linux** — Extract the tar.gz archive and open Finder.html in a modern browser. Alternatively, run `./launch.sh` in the extracted folder to open your default browser via xdg-open or gio. Linux support covers the standalone gallery and manual reference guide. It does not install or run Fortnite.

**Windows**

Double-click **Fortnite Sens Finder.cmd** in dist (extract the ZIP first). It opens the bundled Finder.html in an Edge app window, with the default browser as fallback. No install, account or network needed except to follow source links.

Hover or focus a card for targeting and scope. Open the card, note your original percentages, and enter the displayed values in Fortnite under Settings → Mouse and Keyboard. Select Apply in Fortnite. Copy sensitivities puts a reference list on your clipboard. It cannot paste a whole profile into the game. Favorites use browser local storage.

## Why manual entry

[Epic support](https://www.epicgames.com/help/c-34254770/c-38015632/fortnite-a22311370) identifies %LOCALAPPDATA%\FortniteGame\Saved\Config\WindowsClient\GameUserSettings.ini for settings troubleshooting. It provides no sensitivity mapping. The inspected Windows installation contained bDisableMouseAcceleration but no identifiable mouse sensitivity keys. A [community report](https://www.reddit.com/r/FortniteCompetitive/comments/18g1nsj/) describes separate cloud settings. That report is unofficial and does not establish current support. No INI fields qualified for editing. The app has no game file access, backup or write path, account integration, input automation or DPI controls.

## ProSettings snapshots

Each players.json row contains a display name, original artwork color, reference DPI and percentages in X, Y, targeting, scope, building and editing order. Null means unreported. Values can change. The illustrated emblems are original decorations, not player logos.

- [Peterbot](https://prosettings.net/players/peterbot/)
- [Clix](https://prosettings.net/players/clix/)
- [Mongraal](https://prosettings.net/players/mongraal/)
- [Bugha](https://prosettings.net/players/bugha/)
- [MrSavage](https://prosettings.net/players/mrsavage/)
- [Queasy](https://prosettings.net/players/queasy/)
- [Malibuca](https://prosettings.net/players/malibuca/)
- [Vanyak3kk](https://prosettings.net/players/vanyak3kk/)

## Development

With Node.js installed, run `npm ci`, `npm run build`, then `npm test`. Tests use Edge on Windows and /usr/bin/chromium on Linux (override with CHROMIUM_PATH). They use a temporary browser profile, fixture expectations and a mock clipboard. They open Finder.html directly and save preview.png. Fonts and icons are embedded at build time. See dist/Licenses.txt.
