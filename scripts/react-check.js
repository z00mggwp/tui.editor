/* eslint-disable */
const assert = require('assert');
const { JSDOM } = require('jsdom');
const dom = new JSDOM('<div id="app"></div>', { pretendToBeVisual: true, url: 'http://localhost/' });
const { window } = dom;

Object.getOwnPropertyNames(window)
  .filter((key) => !(key in global))
  .forEach((key) => {
    global[key] = window[key];
  });
global.window = window;
global.document = window.document;
// jsdom has no layout
window.Range.prototype.getClientRects = () => [];
window.Range.prototype.getBoundingClientRect = () => ({ left: 0, right: 0, top: 0, bottom: 0 });
global.IS_REACT_ACT_ENVIRONMENT = true;

const React = require('react');
const { Editor, Viewer } = require('@toast-ui/react-editor');
const major = Number(React.version.split('.')[0]);
const el = document.getElementById('app');
const wait = () => new Promise((resolve) => setTimeout(resolve, 100));

function createRoot() {
  if (major < 18) {
    const ReactDOM = require('react-dom');

    return {
      render: (tree) => ReactDOM.render(tree, el),
      unmount: () => ReactDOM.unmountComponentAtNode(el),
    };
  }
  global.IS_REACT_ACT_ENVIRONMENT = false;

  return require('react-dom/client').createRoot(el);
}

async function main() {
  const root = createRoot();
  const ref = React.createRef();
  const calls = [];
  const show = (name) =>
    root.render(
      React.createElement(
        React.StrictMode,
        null,
        React.createElement(Editor, {
          ref,
          initialValue: '# hello',
          initialEditType: 'wysiwyg',
          onChange: () => calls.push(name),
        }),
        React.createElement(Viewer, { initialValue: '**viewer**' })
      )
    );

  show('first');
  await wait();
  assert.strictEqual(el.querySelectorAll('.toastui-editor-defaultUI').length, 1, 'one editor');
  assert.strictEqual(ref.current.getInstance().getMarkdown(), '# hello');
  assert.ok(el.innerHTML.includes('<strong'), 'the viewer shows its text');

  calls.length = 0;
  ref.current.getInstance().setMarkdown('one');
  assert.ok(calls.length && calls.every((name) => name === 'first'));

  show('second');
  await wait();
  calls.length = 0;
  ref.current.getInstance().setMarkdown('two');
  assert.ok(
    calls.length && calls.every((name) => name === 'second'),
    'the newest handler is called'
  );

  root.unmount();
  await wait();
  assert.strictEqual(el.innerHTML, '');
  console.log(`React ${React.version}: ok`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
