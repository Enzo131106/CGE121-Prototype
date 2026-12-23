"use strict";

(() => {
    const hero = document.querySelector("#metiers");
    const heading = hero.querySelector(".hero-title");
    const titles = heading.querySelectorAll("span");
    const services = hero.querySelector(".hero-services");
    const toggle = hero.querySelector(".hero-toggle");
    const email = document.querySelector("#email-devis");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const carousel = bootstrap.Carousel.getOrCreateInstance(hero, { interval: false, pause: false });

    const overlays = new Set();
    let autoplay = !motion.matches;

    function selectService(index) {
        titles.forEach((title, position) => {
            title.hidden = position !== index;
        });

        const subject = "Demande de devis – " + titles[index].textContent.trim();
        email.search = "?subject=" + encodeURIComponent(subject);
    }

    function updatePlayback() {
        const playing = autoplay && !document.hidden && overlays.size === 0;
        hero.classList.toggle("is-playing", playing);
        heading.setAttribute("aria-live", playing ? "off" : "polite");
        toggle.setAttribute("aria-label", playing
            ? "Mettre le défilement en pause"
            : "Lancer le défilement automatique");
    }

    // Le trait jaune sert de minuteur pour garder la photo et la progression synchronisées.
    services.addEventListener("animationend", event => {
        if (event.animationName === "service-progress" && event.target.classList.contains("active")) {
            carousel.next();
        }
    });

    hero.addEventListener("slide.bs.carousel", event => selectService(event.to));

    toggle.addEventListener("click", () => {
        autoplay = !autoplay;
        updatePlayback();
    });

    hero.addEventListener("focusin", event => {
        if (event.target !== toggle && event.target.matches(":focus-visible")) {
            autoplay = false;
            updatePlayback();
        }
    });

    // Fermer un menu ou le devis ne doit pas annuler une pause demandée par le visiteur.
    for (const component of ["modal", "collapse", "dropdown"]) {
        document.addEventListener("show.bs." + component, event => {
            overlays.add(event.target);
            updatePlayback();
        });
        document.addEventListener("hidden.bs." + component, event => {
            overlays.delete(event.target);
            updatePlayback();
        });
    }

    document.addEventListener("visibilitychange", updatePlayback);
    motion.addEventListener("change", () => {
        if (motion.matches) {
            autoplay = false;
            updatePlayback();
        }
    });

    selectService(0);
    updatePlayback();
})();
