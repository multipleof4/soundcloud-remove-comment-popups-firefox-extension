# SoundCloud Remove Comment Popups

Firefox extension that stops comments from popping up while a track plays. Hover the avatars on the waveform to read them.

Works in both the old and the new SoundCloud UI, on desktop and Android (SoundCloud's mobile site has no popups, so there it only matters in desktop mode). It is [one CSS file](../src/popups.css): no scripts, no data collected.

**[Get it on Firefox Add-ons](https://addons.mozilla.org/firefox/addon/soundcloud-rem-comment-popups/)**

## Build

```sh
bun install --frozen-lockfile
bun run zip   # writes extension.zip
```

To try it, open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on** and pick `extension.zip`.
