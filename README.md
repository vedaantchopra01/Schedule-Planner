# Schedule Planner

A dark, minimal study planner that re-plans itself.

- Tick a task and the plan updates. Miss one and it moves to the front of the next day, with everything after it shifted.
- Mark any day as light or off and the schedule moves around it.
- Every 15 days a revision test opens by itself, with up to 20 questions on finished topics. Mistakes come back in the next test.

## Run it

No build step. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 4173
```

Progress is saved in your browser. Use Tests > Backup to move it to another device.

## Files

| File | What it holds |
| --- | --- |
| `plan.js` | Tasks, links, library and year goals |
| `engine.js` | The scheduler |
| `quiz.js` | Questions and test logic |
| `app.js`, `style.css`, `index.html` | The interface |
| `test.js` | Checks: `node test.js` |

Task ids are how saved ticks are matched, so add new ids and never rename old ones.
