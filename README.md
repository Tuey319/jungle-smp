# Jungle SMP: the history

A website telling the history of Richville, the Jungle SMP and the Forest SMP. Each of the 18 seasons has its own sky, light and block-built scene. The hotbar at the bottom moves between them.

## Run it

Needs Node 24 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000.

## Add a screenshot

1. Put the picture in `public/screenshots`. It shows up in the gallery by itself, with the file name as its caption.
2. For a proper caption, add it to `public/screenshots/captions.json`:

```json
"2022-04-17-snowvilla-podium.webp": {
  "caption": "The podium at Snowvilla, 17 April 2022.",
  "alt": "A wooden podium at night, lit by lanterns and lava.",
  "chapter": "lasalexandria"
}
```

`chapter` is optional and must be an `id` from `lib/chapters.ts`. Press F1 in Minecraft before taking a screenshot to hide the chat and player names, and ask before posting anyone else's.

## Change the history

- Text, colours and weather: `lib/chapters.ts`
- Block scenes: `lib/scenes.ts`
- Links to the code and the book: `lib/site.ts`

Run `npm run check` before sending a change. It checks that text is readable on every sky, and that scenes and captions are valid.

## Licence

The code is MIT. The history text and the screenshots are not: see `LICENSE`.

Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.
