# tialfi-web

Website for the Tialfi app, live at https://tialfi.com (GitHub Pages).

## Pages
- `/` home page
- `/privacy/` privacy policy (App Store privacy URL)
- `/terms/` terms of use
- `/imprint/` Impressum
- `/support/` support and FAQ (App Store support URL)
- `/reset-password.html` password reset page used by Supabase

Every page contains English and German. The language follows the visitor's browser and can be switched in the header; `?lang=de` or `?lang=en` forces a language.

## Notes
- Fonts are hosted in `assets/fonts` on purpose (no Google Fonts, GDPR).
- No cookies, analytics or tracking. If that ever changes, update the privacy policy first.
- `CNAME` is managed by GitHub Pages. Do not delete it.
