# Ink Meridian

A dark theme for [Pi Roam](https://pi.dev), after the Ink Meridian theme of the Rex terminal, with Paper Mono for code.

![A session in Ink Meridian](docs/screenshot.png)

- **Ink colours** for dark mode: a near-black chat, a lighter navy frame around it, and code in Ink Meridian's own hues.
- **An inset panel:** the main area is a rounded panel set into the sidebar and title bar, with tabs as pills and a
  rounded message box. Light mode keeps Pi's colours and gets the same shapes.
- **Slim scrollbars** in slate, without a track.
- **Paper Mono** for code, diffs and terminals, shipped with the plugin so phones show it too.

Set **Theme** to Dark, or to System on a dark device.

## Install

On your Pi's **Plugins** page choose **Add plugin** and enter the line below, or run it in a terminal:

```sh
pi-roam plugin install git:github.com/damtzi/pi-roam-ink-meridian
```

Turn it off on the Plugins page at any time.

## Compatibility

Made on Pi Roam 1.10 and tested on 1.11. It restyles Pi's pages by their design tokens and marks, which are no stable API: a Pi Roam update may change parts of the look.

## Development

```sh
npm install --ignore-scripts
npm run check
```

## Goes well with

- [Sidebar with a little taste](https://github.com/damtzi/pi-roam-sidebar-with-a-little-taste): sidebar headings and motion, Inbox at the top, ⌘, for Settings
- [To do](https://github.com/damtzi/pi-roam-todo): a to-do list that starts sessions
- [Projects](https://github.com/damtzi/pi-roam-projects): a page to manage your projects

## License

[MIT](LICENSE) for the code. Paper Mono by [Paper](https://github.com/paper-design/paper-mono) is under the
[SIL Open Font License 1.1](fonts/OFL.txt). The palette and the name come from the Ink Meridian theme of
[Rex](https://www.superlogical.com/rex) by Superlogical; this is an unofficial port, not affiliated with them.
