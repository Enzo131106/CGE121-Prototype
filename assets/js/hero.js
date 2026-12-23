"use strict";

(() => {
    const hero = document.querySelector("#metiers");
    const titles = hero.querySelectorAll(".hero-title span");
    const counter = hero.querySelector(".hero-current");
    const email = document.querySelector("#email-devis");

    function selectService(index) {
        titles.forEach((title, position) => {
            title.hidden = position !== index;
        });
        counter.textContent = String(index + 1).padStart(2, "0");
        hero.style.setProperty("--position", index);

        const subject = "Demande de devis – " + titles[index].textContent.trim();
        email.search = "?subject=" + encodeURIComponent(subject);
    }

    bootstrap.Carousel.getOrCreateInstance(hero, { interval: false });
    hero.addEventListener("slide.bs.carousel", event => selectService(event.to));
    selectService(0);
})();
