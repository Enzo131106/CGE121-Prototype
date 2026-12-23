"use strict";

(() => {
    const navigation = document.querySelector("#navigation");
    const toggle = document.querySelector(".navbar-toggler");
    const menu = document.querySelector(".dropdown-toggle");
    const navbar = document.querySelector(".navbar");

    const mobileMenu = bootstrap.Collapse.getOrCreateInstance(navigation, { toggle: false });

    function closeNavigation() {
        if (navigation.classList.contains("show")) {
            mobileMenu.hide();
            toggle.focus();
        }
    }

    navigation.addEventListener("click", event => {
        if (event.target.closest(".dropdown-item, a")) {
            if (navigation.classList.contains("show")) {
                closeNavigation();
            } else if (event.target.closest(".dropdown-item")) {
                menu.focus();
            }
        }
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
