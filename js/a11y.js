(function () {
    function markLoaded() {
        document.body.classList.add("is-loaded");
        const skeleton = document.querySelector("#catalogoSkeleton");
        if (skeleton) skeleton.hidden = true;
    }

    document.querySelectorAll("img").forEach((image) => {
        if (!image.hasAttribute("alt") || !image.getAttribute("alt").trim()) {
            const sourceName = (image.getAttribute("src") || "").split("/").pop().replace(/\.[^.]+$/, "").replace(/[-_]/g, " ");
            image.alt = sourceName ? "Imagen de " + sourceName : "Imagen de Happy Nutri";
        }
        if (!image.hasAttribute("loading") && !image.closest(".header-carousel")) {
            image.loading = "lazy";
        }
        const markImageLoaded = () => image.classList.add("is-loaded");
        if (image.complete) markImageLoaded();
        else image.addEventListener("load", markImageLoaded, {once:true});
    });

    if (document.readyState === "complete") markLoaded();
    else window.addEventListener("load", markLoaded, {once:true});
})();
