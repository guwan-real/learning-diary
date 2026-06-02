(function () {
  const copyButtons = document.querySelectorAll(".content pre");
  copyButtons.forEach((pre) => {
    const button = document.createElement("button");
    button.className = "copy-code";
    button.type = "button";
    button.textContent = "Copy";
    button.addEventListener("click", async () => {
      const code = pre.querySelector("code");
      await navigator.clipboard.writeText((code || pre).innerText);
      button.textContent = "Done";
      setTimeout(() => {
        button.textContent = "Copy";
      }, 1200);
    });
    pre.appendChild(button);
  });

  const input = document.querySelector("#search-input");
  const results = document.querySelector("#search-results");
  if (!input || !results) return;

  let index = [];
  fetch(window.__learningDiarySearchIndex || "/index.json")
    .then((res) => res.json())
    .then((data) => {
      index = data;
    })
    .catch(() => {
      results.innerHTML = '<p class="empty">搜索索引加载失败。</p>';
    });

  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    if (!query) {
      results.innerHTML = "";
      return;
    }

    const matches = index
      .filter((item) => {
        const text = [item.title, item.summary, item.content, (item.tags || []).join(" ")]
          .join(" ")
          .toLowerCase();
        return text.includes(query);
      })
      .slice(0, 12);

    results.innerHTML = matches.length
      ? matches.map(renderResult).join("")
      : '<p class="empty">没有找到匹配内容。</p>';
  });

  function renderResult(item) {
    const tags = (item.tags || []).slice(0, 4).map((tag) => `<span>#${escapeHtml(tag)}</span>`).join("");
    return `
      <article class="post-card">
        <a class="post-card-link" href="${item.url}">
          <div class="meta-line"><time>${item.date}</time></div>
          <h2>${escapeHtml(item.title)}</h2>
          <p>${escapeHtml(item.summary || "")}</p>
          <div class="tag-row">${tags}</div>
        </a>
      </article>
    `;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
})();
