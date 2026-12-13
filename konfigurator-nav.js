(() => {
  const configuratorHref = "konfigurator.html";
  const createLink = (className) => {
    const link = document.createElement("a");
    link.href = configuratorHref;
    link.textContent = "Konfigurátor";
    link.className = className;
    return link;
  };

  const desktopNav = document.querySelector("header nav");
  if (desktopNav && !desktopNav.querySelector(`a[href="${configuratorHref}"]`)) {
    desktopNav.appendChild(createLink("text-[11px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground"));
  }

  const mobileNav = document.querySelector("#mobile-menu nav");
  if (mobileNav && !mobileNav.querySelector(`a[href="${configuratorHref}"]`)) {
    mobileNav.appendChild(createLink("rounded px-3 py-3 text-[11px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"));
  }

  const heroQuoteLink = document.querySelector('a[href="#ajanlatkeres-form"]');
  if (heroQuoteLink && !heroQuoteLink.parentElement.querySelector(`a[href="${configuratorHref}"]`)) {
    const link = createLink(heroQuoteLink.className);
    link.textContent = "Ház konfigurálása";
    heroQuoteLink.insertAdjacentElement("afterend", link);
  }
})();
