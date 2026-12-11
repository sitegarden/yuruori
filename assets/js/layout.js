/* 共通ナビゲーション。Firebaseに依存しない表示処理。 */
const siteHeader = document.getElementById("siteHeader");
const siteFooter = document.getElementById("siteFooter");
const siteRoot = new URL("../../", import.meta.url);
const navLinks = [
  { label: "HOME", url: "index.html" },
  { label: "PROFILE", url: "pages/profile.html" },
  { label: "WORKS", url: "index.html#works" },
  { label: "SAMPLE", url: "index.html#samples" },
  { label: "REQUEST", url: "index.html#request" },
  { label: "EXTRA", url: "index.html#extra" }
];
function makeUrl(url) { return new URL(url, siteRoot).href; }
function normalizePath(path) { return path.endsWith("/") ? path + "index.html" : path; }
function setupSiteHeader() {
  if (!siteHeader) return;
  const navHtml = navLinks.map(link => `<a href="${makeUrl(link.url)}">${link.label}</a>`).join("");
  siteHeader.innerHTML = `<header class="site-header yuruori-header">
    <a class="site-logo" href="${makeUrl("index.html")}" aria-label="ゆるおり HOME"><span class="logo-mark">✦</span><span class="logo-text">ゆるおり</span></a>
    <button class="nav-toggle" type="button" id="navToggle" aria-label="メニューを開く" aria-expanded="false" aria-controls="siteNav">MENU</button>
    <nav class="site-nav" id="siteNav" aria-label="メインナビゲーション">${navHtml}</nav>
  </header>`;
}
function setupSiteFooter() {
  if (!siteFooter) return;
  siteFooter.innerHTML = `<footer class="site-footer"><p class="footer-logo">ゆるおり</p><p>ゼロ / Lane の制作と遊びの場所。</p><p class="footer-links">${navLinks.map(link=>`<a href="${makeUrl(link.url)}">${link.label}</a>`).join("<span>/</span>")}</p><p class="footer-small">© ゆるおり</p></footer>`;
}
function setupMobileNav() {
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  if (!navToggle || !siteNav) return;
  function setOpen(open) { siteNav.classList.toggle("open",open); navToggle.textContent=open?"CLOSE":"MENU"; navToggle.setAttribute("aria-label",open?"メニューを閉じる":"メニューを開く"); navToggle.setAttribute("aria-expanded",String(open)); }
  navToggle.addEventListener("click",()=>setOpen(!siteNav.classList.contains("open")));
  siteNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>setOpen(false)));
  document.addEventListener("keydown",event=>{ if(event.key==="Escape"&&siteNav.classList.contains("open")){setOpen(false);navToggle.focus();} });
}
function setupCurrentNav() {
  const siteNav = document.getElementById("siteNav");
  if (!siteNav) return;
  function refresh() {
    const path=normalizePath(location.pathname);
    siteNav.querySelectorAll("a").forEach(link=>{
      const url=new URL(link.href); const same=normalizePath(url.pathname)===path && url.hash===location.hash;
      const worksPage=link.textContent==="WORKS"&&path===normalizePath(new URL("pages/works.html",siteRoot).pathname);
      const extraPage=link.textContent==="EXTRA"&&["play/","notes/"].some(prefix=>path.startsWith(new URL(prefix,siteRoot).pathname));
      const active=same||worksPage||extraPage;
      link.classList.toggle("current",active); if(active)link.setAttribute("aria-current",url.hash?"location":"page");else link.removeAttribute("aria-current");
    });
  }
  refresh(); window.addEventListener("hashchange",refresh);
}
export { setupSiteHeader, setupSiteFooter, setupMobileNav, setupCurrentNav, makeUrl };
