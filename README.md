# Football Site Scaffold

A simple, clean starter you can edit later. Static HTML/CSS/JS with a JSON data file.

## Structure

```
football/
├─ index.html
├─ css/
│  └─ styles.css
├─ js/
│  └─ main.js
├─ data/
│  └─ football.json
├─ pages/
│  ├─ teams.html
│  ├─ players.html
│  ├─ fixtures.html
│  └─ standings.html
└─ assets/
   └─ images/
```

## Files to edit
- index.html: homepage hero + highlights grid
- pages/teams.html: list of teams from `data/football.json`
- pages/players.html: list of players
- pages/fixtures.html: fixtures with UTC dates
- pages/standings.html: table-style cards for standings
- css/styles.css: theme and layout
- js/main.js: small homepage cards and year
- data/football.json: your data source (teams, players, matches, standings)

## Data schema (minimal)
```
{
  "siteName": "Football",
  "season": "2025/26",
  "teams": [{ "id": "ars", "name": "Arsenal", "shortName": "ARS", "stadium": "", "crest": "assets/images/arsenal.png", "primaryColor": "#EF0107" }],
  "players": [{ "id": "ars-saka", "name": "Bukayo Saka", "position": "RW", "teamId": "ars", "number": 7, "nationality": "England", "photo": "assets/images/players/saka.png" }],
  "matches": [{ "id": "match-001", "homeTeamId": "ars", "awayTeamId": "", "utcDate": "2025-08-17T15:30:00Z", "venue": "Emirates Stadium", "status": "SCHEDULED" }],
  "standings": [{ "teamId": "ars", "played": 0, "won": 0, "drawn": 0, "lost": 0, "goalsFor": 0, "goalsAgainst": 0, "goalDifference": 0, "points": 0 }]
}
```

## How to view locally
- Open `index.html` directly in your browser, or
- Serve the folder with a lightweight server (avoids JSON fetch issues):

```bash
# PowerShell
python -m http.server 8000
# then open http://localhost:8000/index.html
```

## Notes
- Place images under `assets/images/` and update paths in JSON.
- You can style further in `css/styles.css`.
- Keep IDs in JSON consistent so pages can cross-reference.


