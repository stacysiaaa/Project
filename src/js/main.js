async function loadHeaderAndFooter() {
  if (
    !window.location.pathname.endsWith("index.html") &&
    !window.location.pathname.endsWith("home.html")
  ) {
    try {
      const res = await fetch("../index.html");
      const text = await res.text();
      const temp = document.createElement("div");
      temp.innerHTML = text;
      const header = temp.querySelector("#site-header");
      const footer = temp.querySelector("#site-footer");
      const headerPlaceholder = document.getElementById("header-placeholder");
      const footerPlaceholder = document.getElementById("footer-placeholder");
      if (header && headerPlaceholder) {
        headerPlaceholder.innerHTML = header.outerHTML;
      }
      if (footer && footerPlaceholder) {
        footerPlaceholder.innerHTML = footer.outerHTML;
      }
      document.querySelectorAll("img").forEach((img) => {
        const src = img.getAttribute("src");
        if (src && src.startsWith("images/")) {
          img.setAttribute("src", "../" + src);
        }
      });
    } catch (err) {
      console.error("Помилка при завантаженні хедера або футера:", err);
    }
  }
}
loadHeaderAndFooter();
