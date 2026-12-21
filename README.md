# Brain Cards on Firebase Hosting

You need [Node.js](https://nodejs.org) 22 or 24 and a free project from the [Firebase console](https://console.firebase.google.com).

Open a terminal in this folder (the one with `firebase.json`) and run:

```
npm install -g firebase-tools
firebase login
firebase use --add
firebase hosting:channel:deploy preview
firebase deploy --only hosting
```

- `firebase use --add` asks which project to use. Type `default` when it asks for an alias.
- The `preview` line gives a temporary link to try on a phone or tablet.
- The last line makes it live at `https://YOUR-PROJECT-ID.web.app`.
- Skip `firebase init`. It is already set up here, and it can overwrite `index.html`.

To change the page later, edit `public/index.html` and run the last line again.

Stickers and filters are saved in the browser on each device, so each device keeps its own.
# brain-activation
# brain-activation
# brain-activation
