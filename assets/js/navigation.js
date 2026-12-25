"use strict";

(() => {
    const navigation = document.querySelector("#navigation");
    const toggle = document.querySelector(".navbar-toggler");
    const menu = document.querySelector(".dropdown-toggle");
    const navbar = document.querySelector(".navbar");
    const sections = [...document.querySelectorAll("main > section")];
    const links = [...navbar.querySelectorAll(".nav-link")];

    function highlightSection() {
        const marker = navbar.offsetHeight + Math.min(140, window.innerHeight * .2);
        let id = "accueil";
        for (const section of sections) {
            if (section.getBoundingClientRect().top > marker) break;
            id = section.id;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
            id = "contact";
        }
        if (id === "references") id = "realisations";

        const current = id === "metiers" ? menu : links.find(link => link.hash === "#" + id);
        if (!current || current.hasAttribute("aria-current")) return;
        links.forEach(link => link.removeAttribute("aria-current"));
        current.setAttribute("aria-current", "location");
    }

    window.addEventListener("scroll", highlightSection, { passive: true });
    window.addEventListener("resize", highlightSection);
    window.addEventListener("pageshow", highlightSection);
    highlightSection();

    const mobileMenu = bootstrap.Collapse.getOrCreateInstance(navigation, { toggle: false });

    function closeNavigation() {
        if (navigation.classList.contains("show")) {
            mobileMenu.hide();
            toggle.focus();
        }
    }

    navbar.addEventListener("click", event => {
        if (event.target.closest("a")) closeNavigation();
    });

    document.addEventListener("click", event => {
        if (!navbar.contains(event.target)) mobileMenu.hide();
    });

    navbar.addEventListener("focusout", event => {
        if (event.relatedTarget && !navbar.contains(event.relatedTarget)) mobileMenu.hide();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !event.defaultPrevented) closeNavigation();
    });

    window.matchMedia("(min-width: 992px)").addEventListener("change", () => {
        mobileMenu.hide();
        bootstrap.Dropdown.getInstance(menu)?.hide();
    });
})();
