# ShopLedger workshop notes

## Stack and layout

- Legacy CommonJS Node.js application using Express 4.
- `server.js` serves `public/` and mounts the API route modules in `routes/`.
- `lib/` contains order, inventory, pricing, tax, coupon, ledger, report, invoice, date, and JSON-store logic.
- `config.js` contains the app settings; `data/db.json` is the persistent data file.

## Commands

- Start the app: `npm start`.
- Run the built-in Node tests here: `node --test --test-isolation=none` (worker spawning is blocked in this environment).
- `npm test` is still the package placeholder and exits with `no test specified`.

## Workshop safety rules

- Write characterization tests before changing behavior; name current behavior explicitly.
- Change only the module(s) covered by the selected ticket.
- Tests must use in-memory data and must never read or write `data/db.json`.
- Add no dependencies.
- Review the diff before opening a pull request.
