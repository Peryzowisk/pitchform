# PitchForm — Soccer Performance

A self-contained, GitHub Pages–ready web application for individual soccer players. Built with HTML, CSS, and vanilla JavaScript, without any build dependencies.

## What works in v1

- Responsive mobile and desktop views: **Today**, **Plan**, **Exercise Library**, and **Progress**.
- Editable player profile with position, experience, training goal, equipment, regular match day, gym/field session frequency, and preferred weight unit.
- Rule-based weekly planner. When a regular match day is selected, foundation strength, speed, optional conditioning, power, and light pre-match work are placed relative to that day.
- Guided workout checklist with session logging, gym weights/reps/sets, RPE, duration, notes, and saved history.
- Check-in for daily readiness, with an optional recovery substitution when fatigue is high.
- Exercise library with 51 exercises/drills, search, and category filters.
- Four-week activity chart and manual baseline performance tests.
- JSON backup export/import and data reset.
- Offline caching via a service worker after the first successful online visit. Installable web app manifest.

**Data stays in the browser:** there are no accounts, cloud sync, server-side storage, or analytics in this version. The app is NOT meant to diagnose injuries or substitute for individualized coaching or medical assessment. Training templates are illustrative and should be reviewed by a qualified strength-and-conditioning professional before any real-world deployment.

## Publish to GitHub Pages (no terminal needed)

1. Download and unzip the distribution.
2. Create a new repository in your GitHub account, e.g., `pitchform`.
3. Upload **the extracted files** to the **root of your repository**. Be sure `index.html`, `styles.css`, `app.js`, `data.js`, `manifest.webmanifest`, `service-worker.js`, `.nojekyll`, and `icons/icon.svg` appear in the correct locations. GitHub's web uploader may hide `.nojekyll`; this application does not require it to run.
4. Commit the files to the `main` branch.
5. In the repository open **Settings → Pages → Build and deployment**.
6. Select **Deploy from a branch**, branch **`main`**, folder **`/(root)`**, then **Save**.
7. GitHub will publish the site at `https://YOUR_USERNAME.github.io/pitchform/`, assuming your repository is named `pitchform`.

Official documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Run locally

Because this is a static project, you can open `index.html` directly for basic functionality. For service-worker/offline testing, use an HTTP server:

```bash
python -m http.server 8000
# Open http://localhost:8000/
```

## Architecture

```text
index.html             App shell and navigation
styles.css             Responsive design system
app.js                 UI, match-aware planner, workout/session logic, persistence
 data.js               Exercise catalog and reviewed-template placeholders
manifest.webmanifest   Installable-web-app metadata
service-worker.js      Offline caching of static assets
icons/icon.svg         App icon
.nojekyll              GitHub Pages static-file compatibility
```

### Stored data

Browser `localStorage` key: `pitchform-player-v1`. The data model contains `profile`, `logs`, `readiness`, `overrides`, and `tests`. Use **Settings → Export JSON** to back up. This is device-/browser-specific, **not synced**.

### Current deliberate constraints

- No user accounts or shared cloud database.
- The planner applies limited equipment substitutions and reduces some sets for beginners. Goal and position are saved, but do **not** yet generate different exercise prescriptions. Match day and requested weekly workout counts affect the schedule.
- The planner has a fixed weekly template; it does not account for total match minutes, soccer practices, injury history, or progressive overload automatically.
- Workout logs are attached to calendar dates (one session per date). Sessions on previous dates remain in history when schedules change.
- `localStorage` is limited and may be cleared by private-browsing modes, device cleanups, or the browser. Export backups regularly.
- Offline use requires an initial online load; static assets are cached by a service worker only on HTTPS or localhost.
- No video demonstrations: exercise descriptions and technique cues are provided.

## Recommended v2

Move player data to Supabase with Row Level Security and implement a real scheduling engine that accounts for training days, soccer practices, match minutes, equipment-compatible exercise substitution, progression and deloads. Add quality-reviewed videos and a separate athlete/coach content review workflow. Do not embed Supabase service-role keys or other server secrets in frontend code.

## Testing

Browser smoke tests have been run for desktop and mobile layouts (using an in-memory page harness). To test the schedule, change your match day in **Training preferences**, then visit **My training plan**.

## License

This prototype is provided for modification and use by its recipient. Review all programming content and accessibility before public distribution.


## Animated exercise demonstrations (v1.1)

All 51 library exercises include an **original, looping schematic SVG motion guide** and three exercise-specific instructional steps. Open an exercise using **Watch demo**, or use **Watch movement** from a workout checklist without losing unsaved workout inputs. Demonstrations support pause/replay and respect reduced-motion preferences. Illustrations work offline after the site is loaded and require no external video service.

**Training accuracy note:** These stick-figure animations are intentionally simplified visual aids, not anatomically precise motion captures or reviewed technique videos. The accompanying cues are educational; consult a qualified coach for complex lifts, high-speed running, and plyometrics.