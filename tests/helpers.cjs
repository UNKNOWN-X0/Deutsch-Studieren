const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");

const read = (file) => readFileSync(join(__dirname, "..", file), "utf8");
const html = read("index.html");
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(([, file]) => [file, read(file)]);
const voidTags = new Set(["meta", "link", "input", "img", "br", "hr"]);

function element(tag, attributes = "") {
  const attr = (name) => attributes.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
  const listeners = {};
  let value = attr("value");
  let text = "";
  const node = {
    tag,
    id: attr("id"),
    className: attr("class") ?? "",
    children: [],
    dataset: {},
    disabled: false,
    get value() { return value ?? this.children.find((child) => child.tag === "option")?.value ?? ""; },
    set value(next) { value = next; },
    get textContent() { return text + this.children.map((child) => child.textContent).join(""); },
    set textContent(next) { text = String(next); this.children = []; },
    set innerHTML(markup) { this.textContent = ""; appendMarkup(this, markup); },
    appendChild(child) { this.children.push(child); },
    querySelectorAll(selector) {
      return this.children.flatMap((child) => {
        const name = selector.slice(1);
        const matches = selector.startsWith("#") ? child.id === name : child.classList.contains(name);
        return [...(matches ? [child] : []), ...child.querySelectorAll(selector)];
      });
    },
    querySelector(selector) { return this.querySelectorAll(selector)[0]; },
    addEventListener(type, callback) { listeners[type] = callback; },
    dispatch(type) { return listeners[type]?.(); },
    click() { if (!this.disabled) return this.dispatch("click"); },
    focus() {},
    visibleText() {
      if (this.hidden || this.classList.contains("hidden")) return "";
      return [text, ...this.children.map((child) => child.visibleText())].join(" ");
    },
  };
  const classes = () => node.className.split(/\s+/).filter(Boolean);
  node.classList = {
    contains: (name) => classes().includes(name),
    add: (name) => { node.className = [...new Set([...classes(), name])].join(" "); },
    remove: (name) => { node.className = classes().filter((item) => item !== name).join(" "); },
  };
  node.appendText = (content) => { text += content; };
  return node;
}

// Model the app's static markup and class-based visibility without a browser.
function appendMarkup(root, markup) {
  const stack = [root];
  for (const [token, tag, attributes, text] of markup.replace(/<!--[\s\S]*?-->/g, "")
    .matchAll(/<\/?([a-z][\w-]*)([^>]*)>|([^<>]+)/gi)) {
    const parent = stack.at(-1);
    if (text) parent.appendText(text);
    else if (token.startsWith("</")) stack.pop();
    else {
      const child = element(tag, attributes);
      parent.appendChild(child);
      if (!voidTags.has(tag)) stack.push(child);
    }
  }
}

function createStorage() {
  const entries = new Map();
  return {
    getItem: (key) => entries.get(key) ?? null,
    setItem: (key, value) => entries.set(key, String(value)),
    removeItem: (key) => entries.delete(key),
  };
}

function createPage({ words, storage = createStorage(), random = () => 0,
  confirm = () => true, fetch = async (url) => { throw new Error(`Unexpected fetch: ${url}`); } } = {}) {
  const root = element("document");
  appendMarkup(root, html);
  const el = (id) => root.querySelector(`#${id}`);
  const timers = new Map();
  let nextTimer = 0;
  const context = vm.createContext({
    window: {},
    document: {
      getElementById: el,
      createElement: element,
      querySelector: root.querySelector.bind(root),
      querySelectorAll: root.querySelectorAll.bind(root),
    },
    localStorage: storage,
    Math: Object.assign(Object.create(Math), { random }),
    console: { error() {} },
    confirm,
    fetch,
    setTimeout(callback) { timers.set(++nextTimer, callback); return nextTimer; },
    clearTimeout(id) { timers.delete(id); },
  });
  for (const [file, script] of scripts) {
    vm.runInContext(script, context, { filename: file });
    if (file === "words.js" && words) context.window.GERMAN_WORDS = words;
  }
  return {
    context, el, storage,
    select(id, value) { el(id).value = value; el(id).dispatch("change"); },
    start() { return el("start-btn").click(); },
    answer(value) { el("answer-input").value = value; el("submit-btn").click(); },
    visibleText() { return root.visibleText(); },
    runTimers() {
      for (const [id, callback] of [...timers]) {
        if (timers.delete(id)) callback();
      }
    },
  };
}

function word(word_de, word_en, category = "animals") {
  return { word_de, word_en, category, forms: { plural: null }, word_en_plural: null };
}

module.exports = { createPage, createStorage, word };
