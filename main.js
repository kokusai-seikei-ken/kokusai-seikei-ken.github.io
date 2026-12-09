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
    // 画像があれば表示(クリックで原寸を開く)
    if (p.image) {
      const link = document.createElement("a");
      link.href = p.image;
      link.target = "_blank";
      link.rel = "noopener";
      const img = document.createElement("img");
      img.src = p.image;
      img.alt = p.imageAlt || p.title;
      img.loading = "lazy";
      link.appendChild(img);
      li.appendChild(link);
    }
        // 詳細ページがあればリンクを表示
    if (p.link) {
      const more = add(li, "a", "詳しく読む →", "more");
      more.href = p.link;
    }
    list.appendChild(li);
  });
