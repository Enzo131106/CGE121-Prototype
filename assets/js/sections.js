"use strict";

(() => {
    const section = document.querySelector("#metiers");
    const services = [...section.querySelectorAll("details")];
    const photos = section.querySelectorAll("[data-picture]");

    function selectPhoto(service) {
        photos.forEach(photo => {
            const visible = photo.dataset.picture === service.id;
            photo.classList.toggle("is-visible", visible);
            photo.setAttribute("aria-hidden", String(!visible));
        });
    }

    services.forEach(service => {
        service.addEventListener("toggle", () => {
            if (!service.open) return;
            services.forEach(other => {
                if (other !== service) other.open = false;
            });
            selectPhoto(service);
        });
    });
    selectPhoto(services[0]);

    function showService() {
        const service = services.find(item => "#" + item.id === location.hash);
        if (!service) return;
        service.open = true;
        selectPhoto(service);
        section.scrollIntoView();
        service.querySelector("summary").focus({ preventScroll: true });
    }

    document.querySelectorAll("#navigation .dropdown-item").forEach(link => {
        link.addEventListener("click", event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            if (link.hash !== location.hash) history.pushState(null, "", link.hash);
            showService();
        });
    });
    window.addEventListener("hashchange", showService);
    showService();

    // Sur téléphone, le sélecteur reprend les libellés des onglets de bureau.
    const tabs = document.querySelector(".sector-tabs");
    const picker = document.createElement("select");
    picker.className = "form-select sector-picker d-md-none";
    picker.setAttribute("aria-label", tabs.getAttribute("aria-label"));
    const buttons = [...tabs.querySelectorAll("button")];
    buttons.forEach((button, index) => {
        const option = new Option(button.textContent.trim(), String(index));
        picker.add(option);
        button.addEventListener("shown.bs.tab", () => {
            picker.selectedIndex = index;
        });
    });
    tabs.before(picker);
    picker.addEventListener("change", () => {
        bootstrap.Tab.getOrCreateInstance(buttons[picker.selectedIndex]).show();
    });

    const logos = document.querySelector("#logos");
    const [prev, next] = document.querySelectorAll(".scroll-logos");
    function updateArrows() {
        prev.disabled = logos.scrollLeft <= 1;
        next.disabled = logos.scrollLeft + logos.clientWidth >= logos.scrollWidth - 1;
    }

    function scrollLogos(direction) {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        logos.scrollBy({ left: logos.clientWidth * direction, behavior: reduced ? "instant" : "smooth" });
    }

    prev.addEventListener("click", () => scrollLogos(-1));
    next.addEventListener("click", () => scrollLogos(1));
    logos.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    updateArrows();
})();
