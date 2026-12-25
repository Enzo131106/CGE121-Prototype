"use strict";

(() => {
    const dialog = document.querySelector("#galerie");
    const gallery = bootstrap.Modal.getOrCreateInstance(dialog);
    const stage = dialog.querySelector(".gallery-stage");
    const image = stage.querySelector("img");
    const caption = stage.querySelector("figcaption");
    const strip = dialog.querySelector(".gallery-strip");
    const [prev, next] = stage.querySelectorAll("button");
    let opener;
    let photos = [];
    let current = 0;

    function centerThumbnail() {
        const thumb = strip.children[current];
        strip.scrollLeft = thumb.offsetLeft - strip.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2;
    }

    function display(index) {
        current = (index + photos.length) % photos.length;
        const photo = photos[current];
        image.src = photo.src;
        image.alt = photo.title;

        const position = document.createElement("span");
        position.textContent = (current + 1) + " / " + photos.length;
        caption.replaceChildren(position, photo.title);

        strip.querySelector("[aria-current]")?.removeAttribute("aria-current");
        strip.children[current].setAttribute("aria-current", "true");
        centerThumbnail();
    }

    function openGallery(group, trigger) {
        opener = trigger;
        dialog.querySelector("h2").textContent = group.getAttribute("aria-label");
        photos = [...group.querySelectorAll("a")].map(link => ({
            src: link.href,
            title: link.querySelector("img")?.alt || link.textContent.trim()
        }));

        strip.replaceChildren();
        photos.forEach((photo, index) => {
            const button = document.createElement("button");
            const preview = new Image();
            preview.src = photo.src;
            preview.alt = "";
            button.type = "button";
            button.setAttribute("aria-label", photo.title);
            button.addEventListener("click", () => display(index));
            button.append(preview);
            strip.append(button);
        });
        display(photos.findIndex(photo => photo.src === trigger.href));
        gallery.show(trigger);
    }

    document.querySelectorAll("[data-gallery] a, [data-open-gallery]").forEach(link => {
        link.addEventListener("click", event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            const group = link.closest("[data-gallery]") ||
                document.querySelector('[data-gallery="' + link.dataset.openGallery + '"]');
            openGallery(group, link);
        });
    });

    // Limiter le grossissement des petites photos d’archives.
    image.addEventListener("load", () => {
        image.style.maxWidth = image.naturalWidth * 2 + "px";
        image.style.maxHeight = image.naturalHeight * 2 + "px";
    });

    dialog.addEventListener("shown.bs.modal", centerThumbnail);
    dialog.addEventListener("hidden.bs.modal", () => opener.focus({ preventScroll: true }));
    prev.addEventListener("click", () => display(current - 1));
    next.addEventListener("click", () => display(current + 1));

    dialog.addEventListener("keydown", event => {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        if (event.key === "ArrowRight") display(current + 1);
        if (event.key === "ArrowLeft") display(current - 1);
        if (event.key === "Home") display(0);
        if (event.key === "End") display(photos.length - 1);
        if (strip.contains(event.target)) strip.children[current].focus({ preventScroll: true });
    });

    let origin = null;
    stage.addEventListener("touchstart", event => {
        origin = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });

    stage.addEventListener("touchend", event => {
        if (!origin) return;
        const dx = event.changedTouches[0].clientX - origin.clientX;
        const dy = event.changedTouches[0].clientY - origin.clientY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
            display(current + (dx < 0 ? 1 : -1));
        }
        origin = null;
    }, { passive: true });
})();
