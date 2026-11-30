# Connected drawer review

This is the Zaylist 2.0 review branch, not the production website. Keep the
frontend and existing Express API on the same HTTPS origin. The Pages export
stays a static, public-catalog demo and must not receive member records or
credentials. Use the regular build, never VITE_PREVIEW, for this service.

The connected service uses the bundled public catalog and its own SQLite
member accounts. It does not use production accounts, rooms, rides, chat,
location, or a production snapshot. Do not copy credentials or database files
from another project. For a persisted review mount a volume at /data and
set ZAYLIST_SANDBOX_DB=/data/preview.db. Set SANDBOX_ORIGIN to its HTTPS
origin, enable idle sleep where supported, and keep one replica. Use a
separate review project. The process must pass /api/health with sandbox=true
and snapshotSource=published-records before exposure.

Entry points: /?open=afterz, /?open=ridez, /?open=zaydark. Use a distinct
review account, not production credentials. Signed-out gates and 18+
consent remain intentional. Public catalog dates are only as fresh as
the committed export.

Browser suite (on a disposable local database only):
```sh
npm ci
npm run build
PORT=4187 ZAYLIST_SANDBOX_DB=/tmp/zaylist-drawer-review.db node server/index.js
# In another terminal with Python Playwright and Chromium:
python scripts/verify-connected-drawers.py
```

The mobile checks operate through the rendered drawers at 320, 402 and
430 px. Test entries are synthetic and must never be created on production.
