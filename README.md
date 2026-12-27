<p align="center"><img src="public/icon.svg" width="80" alt="Minimal Note"></p>
<h1 align="center">Minimal Note</h1>
<p align="center">Write notes, check off tasks and turn photos into searchable text. No account required.</p>
<p align="center"><a href="https://note.yink.in/"><strong>Open Minimal Note</strong></a> · <a href="#run-locally">Run locally</a> · <a href="SECURITY.md">Security</a></p>

<p align="center">
  <img src="public/screens/mobile-home-light.png" width="29%" alt="Notes in light mode">
  <img src="public/screens/mobile-editor.png" width="29%" alt="Editing a note">
  <img src="public/screens/mobile-home-dark.png" width="29%" alt="Notes in dark mode">
</p>

## Everyday use

- **Capture** formatted text, links, images and checklists. Use OCR to extract text from a photo.
- **Organize** with colors, pins, drag-and-drop ordering and reminders.
- **Work offline** after the app has loaded and cached its files. Install it from your browser where supported. Keep the app open for reliable reminders.

## Where your notes live

The web app stores notes in IndexedDB in the current browser profile. Other browsers and devices have separate collections. Clearing site data or losing the profile can erase your notes.

**Back up before switching devices.** Export a JSON backup, keep it somewhere private, then import it on the other device. Import adds notes with new IDs and skips IDs already present. The app does not encrypt local notes or exported files.

OCR runs in your browser and may download worker files and language data. The star counter requests public repository information from GitHub. Sharing a note sends its contents to the destination you choose.

## Run locally

Use Node.js 24 and npm. The static app needs no API keys.

```sh
git clone https://github.com/glofora/minimal-note.git
cd minimal-note
npm ci
npm run dev
```

Run `npm test` for security regression tests and `npm run build` for a production build. Use `npm run preview` to inspect it locally. Deploy the contents of `dist/` at the root of a dedicated HTTPS origin.

The [Google Drive example](GOOGLE_DRIVE_SETUP.md) is separate from the Vite app. It requires a server and an authenticated session integration.

[Report a bug](https://github.com/glofora/minimal-note/issues) · [Report a vulnerability privately](SECURITY.md) · [Security workflow](.github/workflows/security.yml)
