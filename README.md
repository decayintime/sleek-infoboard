# Sleek Infoboard

A glassy, collapsible scene header for [Lumiverse](https://github.com/prolix-oc/Lumiverse). Time, weather, place, outfits, mood, bond and one private thought, tucked under your chapter title.

## Features

- **Fourteen looks:** Circuit, Branch, Glass trace, Hairline, Signal path, Horizon, Orbit, Lock screen Island, Heart meter Dashboard, Gothic, Botanical and Sci-fi, with colour swatches.
- **Board tab:** pick a look and preview it from the tabs, or from the board icon in the chat's top bar.
- **Chapter headings** in seven looks, or off, in the Board tab. Turn off any other chapter prompt.
- **AM / PM or 24-hour, °C or °F**, in the Board tab.
- **Scene breaks** that match the chapter look (on or off), plus **one-tap sets** for Gothic, Botanical and Sci-fi.
- **Chapter list** in the Board tab: tap a title to jump there. Needs the chat permission (used only to read).
- **Extras**, each switchable: separate scene-break style, chapter ending, drop cap.
- **Menu style**: drop-down, pillars or all open, and hide the sections you do not use.
- **Tap to open or close** each board.
- **Other characters:** mood and outfit on an "Also here" card (switchable).
- **Day of the week**, worked out from the date.
- **Character agendas:** what each one is doing, knows and is fibbing about, on a perforated ticket at the end of the reply. Weekday, where, knows, missed, fibs and moons each switch on or off in the Board tab.
- **Automatic weather emoji**, with a moon for clear nights.
- **Built-in prompt:** nothing to paste, no regex scripts.

## Install

1. In Lumiverse, open **Extensions** and install from `https://github.com/decayintime/sleek-infoboard`
2. Grant the `interceptor` permission.
3. Enable the extension.

Turn off any older infoboard prompt or regex so they don't clash.

## How it works

The extension asks the AI to start each reply with a short tag, then draws it as a board:

```
<infoboard name="Kai">14:23 | 16.04.2026 | +18°C, Sunny | Moscow, Park | Black hoodie, jeans | Curious, playful, relaxed | Grey sweater, glasses | Friends, 42 days | "I wonder if she noticed me"</infoboard>
```

The tag stays in the message text. Older `{...}` headers in chat history are converted in the prompt only, so the AI follows the new format. Saved messages are not changed.

## Troubleshooting

- **No board:** edit the reply and look for `<infoboard`. If it's missing, check that the permission is granted and that the prompt breakdown lists **Infoboard header**.
- **No Board tab:** check **Extension UI** in the Extensions panel and make sure it isn't hidden.
- **Changes not showing:** tap **Update**, then **Restart**.

Blackletter: KaTeX Fraktur font, SIL Open Font License.
