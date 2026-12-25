"use strict";

(() => {
    const form = document.querySelector("#devis");
    const { prestation, lieu, periode, travaux } = form.elements;
    const status = document.querySelector("#retour-devis");
    const draft = document.querySelector("#brouillon");
    const address = document.querySelector(".contact-email").href;

    function clearStatus() {
        status.textContent = "";
        draft.hidden = true;
        draft.value = "";
        travaux.setCustomValidity("");
    }

    document.querySelectorAll("a[data-service]").forEach(link => {
        // Sans JavaScript, le lien HTML mène aux coordonnées de l’entreprise.
        link.hash = form.id;
        link.addEventListener("click", () => {
            prestation.value = link.dataset.service;
            clearStatus();
        });
    });

    form.addEventListener("input", clearStatus);

    function prepareMessage() {
        travaux.setCustomValidity(travaux.value.trim() ? "" : "Décrivez les travaux à prévoir.");
        if (!form.reportValidity()) return null;

        const service = prestation.selectedOptions[0].textContent;
        const subject = "Demande de devis – " + service;
        const body = [
            "Bonjour,",
            "",
            "Je souhaite un devis pour les travaux suivants.",
            service,
            "Chantier à " + lieu.value.trim(),
            periode.value.trim() ? "Période souhaitée — " + periode.value.trim() : null,
            "",
            travaux.value.trim(),
            "",
            "Cordialement,"
        ].filter(line => line !== null).join("\r\n");

        return { subject, body };
    }

    form.addEventListener("submit", event => {
        event.preventDefault();
        const message = prepareMessage();
        if (!message) return;

        status.textContent = "Si rien ne s’ouvre, copiez le texte et envoyez-le à " + address.slice(7) + ".";
        window.location.href = address + "?subject=" + encodeURIComponent(message.subject)
            + "&body=" + encodeURIComponent(message.body);
    });

    form.querySelector("#copier").addEventListener("click", async () => {
        const message = prepareMessage();
        if (!message) return;
        const text = message.subject + "\n\n" + message.body;
        try {
            await navigator.clipboard.writeText(text);
            status.textContent = "Texte copié. Collez-le dans un e-mail à " + address.slice(7) + ".";
        } catch {
            draft.value = text;
            draft.hidden = false;
            draft.select();
            status.textContent = "Copiez le texte ci-dessous et envoyez-le à " + address.slice(7) + ".";
        }
    });

    const mapButton = document.querySelector('[aria-controls="plan"]');
    const map = document.querySelector("#plan");
    const frame = map.querySelector("iframe");
    mapButton.addEventListener("click", () => {
        map.hidden = !map.hidden;
        mapButton.setAttribute("aria-expanded", String(!map.hidden));
        mapButton.querySelector("span").textContent = map.hidden ? "Voir le plan" : "Masquer le plan";
        if (map.hidden) frame.removeAttribute("src");
        else frame.src = frame.dataset.src;
    });
})();
