# Ink Meridian

A dark theme for [Pi Roam](https://pi.dev), after the Ink Meridian theme of the Rex terminal, with Paper Mono for code.

![A session in Ink Meridian](docs/screenshot.png)

- **Ink colours** for dark mode: a near-black chat, a lighter navy frame around it, and code in Ink Meridian's own hues.
- **An inset panel:** the main area is a rounded panel set into the sidebar and title bar, with tabs as pills and a
  rounded message box. Light mode keeps Pi's colours and gets the same shapes.
- **Slim scrollbars** in slate, without a track.
- **Paper Mono** for code, diffs and terminals, shipped with the plugin so phones show it too.

Set **Theme** to Dark, or to System on a dark device. With [Themes](https://github.com/damtzi/pi-roam-themes) it is one
choice beside Pi's own look; without it, it shows as long as it is on.

## Install

On your Pi's **Plugins** page choose **Add plugin** and enter the line below, or run it in a terminal:

```sh
pi-roam plugin install git:github.com/damtzi/pi-roam-ink-meridian
```

Turn it off on the Plugins page at any time.

## Compatibility

Made on Pi Roam 1.10 and tested on 1.11 and 1.12. It restyles Pi's pages by their design tokens and marks, which are no stable API: a Pi Roam update may change parts of the look.

## Development

```sh
npm install --ignore-scripts
npm run check
```

## Goes well with

- [Themes](https://github.com/damtzi/pi-roam-themes): pick between Pi's own look and installed themes
- [Sidebar with a little taste](https://github.com/damtzi/pi-roam-sidebar-with-a-little-taste): a sidebar of sections that fold, Inbox at the top, ⌘B and ⌘,
- [Projects](https://github.com/damtzi/pi-roam-projects): a page to manage your projects, with icons of your own
- [To do](https://github.com/damtzi/pi-roam-todo): a to-do list that starts sessions
- [Usage](https://github.com/damtzi/pi-roam-usage): how much of your Claude and ChatGPT plans is used
- [About Pi Roam](https://github.com/damtzi/pi-roam-about): your version of Pi Roam, and whether there is a newer one

## License

[MIT](LICENSE) for the code. Paper Mono by [Paper](https://github.com/paper-design/paper-mono) is under the
[SIL Open Font License 1.1](fonts/OFL.txt). The palette and the name come from the Ink Meridian theme of
[Rex](https://www.superlogical.com/rex) by Superlogical; this is an unofficial port, not affiliated with them.
