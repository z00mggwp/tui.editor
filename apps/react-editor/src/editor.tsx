import React from 'react';
import Editor, { EventMap } from '@toast-ui/editor';
import type { EditorProps, EventNames } from '../index';

export default class extends React.Component<EditorProps> {
  rootEl = React.createRef<HTMLDivElement>();

  editorInst!: Editor;

  getRootElement() {
    return this.rootEl.current;
  }

  getInstance() {
    return this.editorInst;
  }

  boundEventNames = new Set<string>();

  getBindingEventNames(props: EditorProps) {
    return Object.keys(props)
      .filter((key) => /^on[A-Z][a-zA-Z]+/.test(key))
      .filter((key) => props[key as EventNames]);
  }

  // Calls the handler of the latest props, so it is bound once and never has to be removed.
  // Removing by event name would also remove the handlers the editor needs itself.
  createHandler(key: string) {
    this.boundEventNames.add(key);

    return (...args: any[]) => {
      const handler = this.props[key as EventNames] as ((...params: any[]) => any) | undefined;

      return handler ? handler(...args) : undefined; // eslint-disable-line no-undefined
    };
  }

  getEventName(key: string) {
    return (key[2].toLowerCase() + key.slice(3)) as keyof EventMap;
  }

  bindEventHandlers(props: EditorProps) {
    this.getBindingEventNames(props)
      .filter((key) => !this.boundEventNames.has(key))
      .forEach((key) => {
        this.editorInst.on(this.getEventName(key), this.createHandler(key));
      });
  }

  getInitEvents() {
    const events: Record<string, EventMap[keyof EventMap]> = {};

    this.boundEventNames.clear();
    this.getBindingEventNames(this.props).forEach((key) => {
      events[this.getEventName(key)] = this.createHandler(key);
    });

    return events;
  }

  componentDidMount() {
    this.editorInst = new Editor({
      el: this.rootEl.current!,
      ...this.props,
      events: this.getInitEvents(),
    });
  }

  shouldComponentUpdate(nextProps: EditorProps) {
    const instance = this.getInstance();
    const { height, previewStyle } = nextProps;

    if (height && this.props.height !== height) {
      instance.setHeight(height);
    }

    if (previewStyle && this.props.previewStyle !== previewStyle) {
      instance.changePreviewStyle(previewStyle);
    }

    this.bindEventHandlers(nextProps);

    return false;
  }

  // React 18 mounts twice in strict mode, and without this there would be two editors
  componentWillUnmount() {
    this.editorInst.destroy();
    this.rootEl.current!.innerHTML = '';
  }

  render() {
    return <div ref={this.rootEl} />;
  }
}
