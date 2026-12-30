(function () {
    const STORAGE_KEY = "happy-nutri-storage-accepted";

    function showBanner() {
        let banner = document.querySelector("#storageBanner");
        if (!banner) {
            banner = document.createElement("div");
            banner.id = "storageBanner";
            banner.className = "storage-banner";
            banner.setAttribute("role", "dialog");
            banner.setAttribute("aria-label", "Aviso de almacenamiento local");
            banner.innerHTML = `
                <p>Este sitio usa almacenamiento local para recordar tu carrito y preferencias. No vendemos tus datos.</p>
                <div class="storage-banner-actions">
                    <a href="${getPrivacyUrl()}">Política de Privacidad</a>
                    <button type="button" class="storage-accept">Aceptar</button>
                </div>`;
            document.body.appendChild(banner);
        }
        document.body.classList.add("storage-banner-visible");
        banner.hidden = false;
        banner.querySelector(".storage-accept").onclick = function () {
            localStorage.setItem(STORAGE_KEY, "true");
            banner.hidden = true;
            document.body.classList.remove("storage-banner-visible");
        };
    }

    function getPrivacyUrl() {
        if (location.pathname.includes("/restaurante/")) return "../legal/privacidad/";
        if (location.pathname.includes("/legal/terminos/")) return "../privacidad/";
        if (location.pathname.includes("/legal/privacidad/")) return "./";
        return "legal/privacidad/";
    }

    if (!localStorage.getItem(STORAGE_KEY)) showBanner();

    document.querySelectorAll(".js-manage-storage").forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            localStorage.removeItem(STORAGE_KEY);
            showBanner();
        });
    });
})();
