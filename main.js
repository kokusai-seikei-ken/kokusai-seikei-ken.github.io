// news.js の内容を画面に並べる(日付の新しい順)
const list = document.getElementById("posts");

function add(parent, tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  parent.appendChild(el);
  return el;
}

[...posts]
  .sort((a, b) => b.date.localeCompare(a.date))
  .forEach((p) => {
    const li = document.createElement("li");
    const meta = add(li, "div", "", "meta");
    add(meta, "time", p.date.replaceAll("-", "."));
    add(meta, "span", p.type, "tag");
    add(li, "h3", p.title);
    add(li, "p", p.body);
    list.appendChild(li);
  });
