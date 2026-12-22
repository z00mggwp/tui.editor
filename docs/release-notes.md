This continues TOAST UI Editor 3.2.3, which its authors archived. It is not made by NHN Cloud. The package names and the options are the same.

**Changed defaults**

- The hostname of your site is no longer sent to Google Analytics. The chart and colour plugins follow the same setting. Set `usageStatistics: true` if you want the old behaviour.

**Security**

- `dompurify` goes from 2.3.3 to version 3. It is no longer copied into the npm build, so its next security updates reach you with a normal `npm update`. Internet Explorer is no longer supported because of this.
- Code blocks without a language are escaped in the code highlight plugin ([#3221](https://github.com/nhn/tui.editor/pull/3221) by hexwayteam).

**React**

- Works with React 18 and 19, also in strict mode, where there used to be two editors.
- Event handlers no longer switch off the ones the editor needs itself.
- The editor is destroyed when the component is removed.

**Fixed**

- Undo stops at the first content and no longer empties the editor.
- Adding a link uses the text you typed, not only the selected text.
- Widgets work inside tables ([#3261](https://github.com/nhn/tui.editor/pull/3261) by jgskillable).
- `height` can be changed in the Vue component.
- The editor can be imported where there is no `navigator`.
- `prosemirror-transform` is listed as a dependency ([#3202](https://github.com/nhn/tui.editor/pull/3202) by weaverryan).
- CSS property case ([#3254](https://github.com/nhn/tui.editor/pull/3254) by hobk), and a mistake in the docs ([#3278](https://github.com/nhn/tui.editor/pull/3278) by ChidyOmmy).

**New**

- `disallowDeepHeading: false` allows headings in lists and quotes ([#3247](https://github.com/nhn/tui.editor/pull/3247) by nachitox).
- `editor.off(type, handler)` removes one handler.
- Norwegian Nynorsk, and better Norwegian Bokmål ([#3333](https://github.com/nhn/tui.editor/pull/3333) by arvindfroi).
