import { setupSiteHeader, setupSiteFooter, setupMobileNav, setupCurrentNav } from "./assets/js/layout.js";
setupSiteHeader(); setupSiteFooter(); setupMobileNav(); setupCurrentNav();
const modules = ["links", "counter", "post-validation", "clap", "fortune", "guestbook", "admin", "cats", "secret", "tweets", "board"];
(async () => {
  for (const name of modules) {
    try { await import(`./assets/js/${name}.js`); }
    catch (error) { console.error(`ゆるおり: ${name} の読み込みに失敗`, error); }
  }
})();
