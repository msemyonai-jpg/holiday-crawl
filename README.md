# Holiday Team Bar Crawl

Live standings for the FC Valero × Booling in the Beyoo holiday bar crawl (Barcelona, Thu 10 Dec 2026).

- `index.html`: the whole site. It reads the "Sync" tab of the shared Google Sheet in the browser every minute; the `/*BAKED*/` block is the fallback.
- `run.js`: headless check. `node run.js` or `node run.js '<json of Sync strings>' 'HH:MM'`.
- `sync.py`: bakes a snapshot of the Sync strings into `index.html`.
