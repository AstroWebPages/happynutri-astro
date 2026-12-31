(function () {
    const products = [
        {slug:"pupusa-especial-queso",name:"Pupusa Especial de Queso",category:"Especiales",price:1,image:"pupusa-queso.png",description:"Abundante quesillo derretido con curtido y salsa.",nutrition:{calories:320,protein:14,carbs:32,fats:15,fiber:2.5,sodium:480}},
        {slug:"pupusa-especial-queso-loroco",name:"Pupusa Especial de Queso con Loroco",category:"Especiales",price:1,image:"pupusa-queso-loroco.png",description:"Quesillo fundido con loroco picado y fresco.",nutrition:{calories:310,protein:14,carbs:33,fats:14,fiber:3.2,sodium:470}},
        {slug:"pupusa-especial-ajo",name:"Pupusa Especial de Ajo",category:"Especiales",price:1,image:"pupusa-ajo.png",description:"Quesillo sazonado con ajo finamente picado.",nutrition:{calories:325,protein:14,carbs:33,fats:15,fiber:2.6,sodium:490}},
        {slug:"pupusa-especial-pollo",name:"Pupusa Especial de Pollo",category:"Especiales",price:1,image:"pupusa-pollo.png",description:"Pollo desmenuzado y guisado con quesillo derretido.",nutrition:{calories:335,protein:19,carbs:32,fats:14,fiber:2.5,sodium:520}},
        {slug:"pupusa-chicharron",name:"Pupusa de Chicharrón (Cerdo)",category:"Especiales",price:1,image:"pupusa-chicharron.jfif",description:"Chicharrón de cerdo guisado y sazonado.",nutrition:{calories:390,protein:18,carbs:34,fats:19,fiber:2.8,sodium:610}},
        {slug:"pupusa-chicharron-queso",name:"Pupusa de Chicharrón con Queso",category:"Especiales",price:1,image:"pupusa-chicharron-queso.jfif",description:"Chicharrón de cerdo guisado con quesillo derretido.",nutrition:{calories:410,protein:20,carbs:35,fats:21,fiber:3,sodium:640}},
        {slug:"pupusa-jalapeno-queso",name:"Pupusa de Jalapeño Verde con Queso",category:"Especiales",price:1,image:"pupusa-jalapeno-queso.png",description:"Jalapeño verde picado con quesillo derretido.",nutrition:{calories:315,protein:14,carbs:34,fats:14,fiber:3,sodium:500}},
        {slug:"pupusa-frijol-queso",name:"Pupusa de Frijol con Queso",category:"Tradicionales",price:.75,image:"pupusa-frijol-queso.png",description:"Frijol refrito mezclado con quesillo salvadoreño.",nutrition:{calories:305,protein:12,carbs:39,fats:11,fiber:5,sodium:450}},
        {slug:"pupusa-revuelta",name:"Pupusa Revuelta",category:"Tradicionales",price:.75,image:"pupusa-revuelta.png",description:"Chicharrón, frijoles refritos y quesillo derretido.",nutrition:{calories:360,protein:16,carbs:36,fats:17,fiber:4,sodium:590}},
        {slug:"pupusa-frijol",name:"Pupusa de Frijol",category:"Tradicionales",price:.75,image:"pupusa-frijol.png",description:"Frijoles rojos refritos bien sazonados.",nutrition:{calories:255,protein:8,carbs:42,fats:6,fiber:6,sodium:380}}
    ];

    const grid = document.querySelector("#pupusaGrid");
    const cartOverlay = document.querySelector("#cartOverlay");
    const cartItems = document.querySelector("#cartItems");
    const cartCount = document.querySelector("#cartCount");
    const cartSubtotal = document.querySelector("#cartSubtotal");
    const cartTotal = document.querySelector("#cartTotal");
    const cartFab = document.querySelector("#cartFab");
    const cartClose = document.querySelector("#cartClose");
    const whatsappBtn = document.querySelector("#whatsappOrder");
    const STORAGE_KEY = "happy-nutri-restaurante-cart";
    let cart = loadCart();

    function loadCart() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
        catch (_) { return []; }
    }

    function saveCart() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        renderCart();
    }

    function formatMoney(value) { return "$" + value.toFixed(2); }
    function formatValue(key, value) {
        if (key === "sodium") return value + " mg";
        if (key === "calories") return value + " kcal";
        return value + " g";
    }

    function renderProducts() {
        grid.innerHTML = products.map((product, index) => {
            const n = product.nutrition;
            return `
            <article id="${product.slug}" class="pupusa-card-wrap" data-category="${product.category}" data-slug="${product.slug}">
                <div class="pupusa-card">
                    <section class="pupusa-face pupusa-front" aria-hidden="false">
                        <div class="pupusa-media">
                            <span class="pupusa-badge ${product.category === "Tradicionales" ? "tradicional" : ""}">${product.category === "Especiales" ? "Especial" : "Tradicional"}</span>
                            <img src="../catalogo/${product.image}" alt="${product.name}" loading="${index < 3 ? "eager" : "lazy"}">
                        </div>
                        <div class="pupusa-body">
                            <h2 class="pupusa-name">${product.name}</h2>
                            <p class="pupusa-description">${product.description}</p>
                            <div class="pupusa-price-row"><strong class="pupusa-price">${formatMoney(product.price)}</strong><span class="text-muted small">1 unidad</span></div>
                            <div class="masa-row">
                                <strong class="small">Tipo de masa</strong>
                                <div class="masa-switch-card masa-front" role="group" aria-label="Tipo de masa">
                                    <button type="button" class="is-active" data-masa="Maíz" aria-pressed="true">Maíz</button>
                                    <button type="button" data-masa="Arroz" aria-pressed="false">Arroz</button>
                                </div>
                            </div>
                            <div class="cantidad-row"><span class="small fw-bold me-2">Cantidad</span><div class="cantidad-control"><button type="button" data-card-minus aria-label="Disminuir cantidad">−</button><output data-card-qty>1</output><button type="button" data-card-plus aria-label="Aumentar cantidad">+</button></div></div>
                            <div class="card-actions"><button type="button" class="agregar-btn" data-add>Agregar al carrito</button><button type="button" class="nutri-link" data-info aria-expanded="false" aria-controls="nutri-${product.slug}">Info nutricional</button></div>
                        </div>
                    </section>
                    <section class="pupusa-face pupusa-back" id="nutri-${product.slug}" aria-hidden="true" inert>
                        <header class="pupusa-back-header"><div><h3>Información Nutricional</h3><p>Por 1 pupusa mediana</p></div><button type="button" class="back-close" data-back aria-label="Volver al frente">↻</button></header>
                        <div class="pupusa-back-content">
                            <div class="masa-switch-card masa-back" role="group" aria-label="Tipo de masa">
                                <button type="button" class="is-active" data-masa-back="Maíz" aria-pressed="true">Maíz</button>
                                <button type="button" data-masa-back="Arroz" aria-pressed="false">Arroz</button>
                            </div>
                            <div class="nutrition-grid">
                                <div class="nutrition-stat calories"><strong data-nutri="calories">${n.calories} kcal</strong><span>Calorías</span></div>
                                <div class="nutrition-stat"><strong data-nutri="protein">${n.protein} g</strong><span>Proteína</span></div>
                                <div class="nutrition-stat"><strong data-nutri="carbs">${n.carbs} g</strong><span>Carbohidratos</span></div>
                                <div class="nutrition-stat"><strong data-nutri="fats">${n.fats} g</strong><span>Grasas</span></div>
                                <div class="nutrition-stat"><strong data-nutri="fiber">${n.fiber} g</strong><span>Fibra</span></div>
                                <div class="nutrition-stat"><strong data-nutri="sodium">${n.sodium} mg</strong><span>Sodio</span></div>
                            </div>
                            <div class="nutri-bar-list">
                                ${["calories","protein","carbs","fats","fiber"].map((key) => `<div class="nutri-bar-row"><span>${key === "calories" ? "Calorías" : key === "protein" ? "Proteína" : key === "carbs" ? "Carbohidratos" : key === "fats" ? "Grasas" : "Fibra"}</span><div class="nutri-bar-track"><div class="nutri-bar-fill" data-bar="${key}" style="--bar-width:0%"></div></div><strong data-nutri="${key}">${formatValue(key,n[key])}</strong></div>`).join("")}
                            </div>
                            <p class="nutri-disclaimer">Valores aproximados por unidad. No incluyen curtido ni salsa.</p>
                        </div>
                    </section>
                </div>
            </article>`;
        }).join("");

        grid.querySelectorAll(".pupusa-card-wrap").forEach((wrapper) => {
            const card = wrapper.querySelector(".pupusa-card");
            const product = products.find((item) => item.slug === wrapper.dataset.slug);
            let masa = "Maíz";
            let qty = 1;
            const qtyOutput = wrapper.querySelector("[data-card-qty]");

            function syncMasa(selected) {
                masa = selected;
                wrapper.querySelectorAll(".masa-front [data-masa]").forEach((item) => {
                    const active = item.dataset.masa === masa;
                    item.classList.toggle("is-active", active);
                    item.setAttribute("aria-pressed", String(active));
                });
                wrapper.querySelectorAll(".masa-back [data-masa-back]").forEach((item) => {
                    const active = item.dataset.masaBack === masa;
                    item.classList.toggle("is-active", active);
                    item.setAttribute("aria-pressed", String(active));
                });
                updateNutrition(wrapper, product, masa);
            }

            wrapper.querySelectorAll(".masa-front [data-masa]").forEach((button) => button.addEventListener("click", () => syncMasa(button.dataset.masa)));
            wrapper.querySelectorAll(".masa-back [data-masa-back]").forEach((button) => button.addEventListener("click", () => syncMasa(button.dataset.masaBack)));
            wrapper.querySelector("[data-card-minus]").addEventListener("click", () => { qty = Math.max(1, qty - 1); qtyOutput.textContent = String(qty); });
            wrapper.querySelector("[data-card-plus]").addEventListener("click", () => { qty = Math.min(99, qty + 1); qtyOutput.textContent = String(qty); });
            wrapper.querySelector("[data-info]").addEventListener("click", () => {
                card.classList.add("is-flipped");
                const back = wrapper.querySelector(".pupusa-back");
                const front = wrapper.querySelector(".pupusa-front");
                const infoButton = wrapper.querySelector("[data-info]");
                back.classList.add("is-visible");
                back.setAttribute("aria-hidden", "false");
                back.removeAttribute("inert");
                front.setAttribute("aria-hidden", "true");
                front.setAttribute("inert", "");
                infoButton.setAttribute("aria-expanded", "true");
                history.replaceState(null, "", "#" + product.slug);
                updateNutrition(wrapper, product, masa);
            });
            wrapper.querySelector("[data-back]").addEventListener("click", () => {
                card.classList.remove("is-flipped");
                const back = wrapper.querySelector(".pupusa-back");
                const front = wrapper.querySelector(".pupusa-front");
                const infoButton = wrapper.querySelector("[data-info]");
                back.classList.remove("is-visible");
                back.setAttribute("aria-hidden", "true");
                back.setAttribute("inert", "");
                front.setAttribute("aria-hidden", "false");
                front.removeAttribute("inert");
                infoButton.setAttribute("aria-expanded", "false");
                infoButton.focus();
            });
            wrapper.querySelector("[data-add]").addEventListener("click", () => {
                const key = product.slug + "|" + masa;
                const existing = cart.find((item) => item.key === key);
                if (existing) existing.quantity += qty;
                else cart.push({key, slug:product.slug, name:product.name, price:product.price, image:product.image, masa, quantity:qty});
                saveCart();
                animateToCart(wrapper, product.image);
                const live = document.querySelector("#cartLive");
                if (live) live.textContent = `${qty} ${product.name} agregado al carrito. Masa ${masa}.`;
            });
            updateNutrition(wrapper, product, masa);
        });
    }

    function updateNutrition(wrapper, product, masa) {
        const rice = masa === "Arroz";
        const n = product.nutrition;
        const values = {calories:n.calories+(rice?15:0),protein:n.protein,carbs:n.carbs+(rice?3:0),fats:n.fats,fiber:n.fiber,sodium:n.sodium};
        wrapper.querySelectorAll("[data-nutri]").forEach((node) => {
            const key = node.dataset.nutri;
            node.textContent = formatValue(key, values[key]);
        });
        const max = {calories:400,protein:25,carbs:50,fats:20,fiber:8};
        wrapper.querySelectorAll("[data-bar]").forEach((bar) => {
            const key = bar.dataset.bar;
            bar.style.setProperty("--bar-width", Math.min(100, values[key] / max[key] * 100) + "%");
        });
    }

    function animateToCart(wrapper, imageName) {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            cartFab.classList.remove("is-pulsing");
            void cartFab.offsetWidth;
            cartFab.classList.add("is-pulsing");
            window.setTimeout(() => cartFab.classList.remove("is-pulsing"), 80);
            return;
        }
        const source = wrapper.querySelector(".pupusa-media img");
        const sourceRect = source.getBoundingClientRect();
        const targetRect = cartFab.getBoundingClientRect();
        const startX = sourceRect.left + sourceRect.width / 2 - 38;
        const startY = sourceRect.top + sourceRect.height / 2 - 38;
        const endX = targetRect.left + targetRect.width / 2 - 38;
        const endY = targetRect.top + targetRect.height / 2 - 38;

        const clone = document.createElement("img");
        clone.className = "fire-clone";
        clone.src = "../catalogo/" + imageName;
        clone.alt = "";
        clone.style.left = startX + "px";
        clone.style.top = startY + "px";
        document.body.appendChild(clone);

        const controlX = (startX + endX) / 2 + (startX > endX ? 90 : -90);
        const controlY = Math.min(startY, endY) - 180;
        const duration = 850;
        const started = performance.now();

        function fly(now) {
            const progress = Math.min(1, (now - started) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const inverse = 1 - eased;
            const x = inverse * inverse * startX + 2 * inverse * eased * controlX + eased * eased * endX;
            const y = inverse * inverse * startY + 2 * inverse * eased * controlY + eased * eased * endY;
            const scale = 1 - eased * .38;
            clone.style.transform = "translate3d(" + (x - startX) + "px," + (y - startY) + "px,0) scale(" + scale + ") rotate(" + (eased * 180) + "deg)";
            clone.style.filter = "drop-shadow(0 0 " + (8 + eased * 10) + "px rgba(255,145,39,.95)) saturate(" + (1 + eased * .18) + ")";

            if (progress > .12 && progress < .92 && Math.random() > .72) {
                createSpark(x + 38, y + 38);
            }
            if (progress > .18 && progress < .82 && Math.random() > .88) {
                createFlame(x + 38, y + 38);
            }

            if (progress < 1) requestAnimationFrame(fly);
            else {
                clone.remove();
                cartFab.classList.remove("is-pulsing");
                void cartFab.offsetWidth;
                cartFab.classList.add("is-pulsing");
                window.setTimeout(() => cartFab.classList.remove("is-pulsing"), 800);
            }
        }
        requestAnimationFrame(fly);
    }

    function createSpark(x, y) {
        const spark = document.createElement("span");
        spark.className = "flight-spark";
        spark.style.left = x + "px";
        spark.style.top = y + "px";
        document.body.appendChild(spark);
        const dx = (Math.random() - .5) * 70;
        const dy = -20 - Math.random() * 55;
        spark.animate([
            {transform:"translate(0,0) scale(1)", opacity:1},
            {transform:"translate("+dx+"px,"+dy+"px) scale(.15)", opacity:0}
        ], {duration:550+Math.random()*350, easing:"ease-out"});
        window.setTimeout(() => spark.remove(), 900);
    }

    function createFlame(x, y) {
        const flame = document.createElement("span");
        flame.className = "flight-flame";
        flame.textContent = "🔥";
        flame.style.left = x + "px";
        flame.style.top = y + "px";
        document.body.appendChild(flame);
        const dx = (Math.random() - .5) * 45;
        flame.animate([
            {transform:"translate(0,0) scale(.7)", opacity:.9},
            {transform:"translate("+dx+"px,-45px) scale(1.25)", opacity:0}
        ], {duration:650, easing:"ease-out"});
        window.setTimeout(() => flame.remove(), 700);
    }

    function cartTotals() {
        return cart.reduce((totals, item) => { totals.count += item.quantity; totals.subtotal += item.price * item.quantity; return totals; }, {count:0, subtotal:0});
    }

    function renderCart() {
        const totals = cartTotals();
        cartCount.textContent = String(totals.count);
        cartSubtotal.textContent = formatMoney(totals.subtotal);
        cartTotal.textContent = formatMoney(totals.subtotal);
        cartFab.setAttribute("aria-label", `Abrir carrito, ${totals.count} ${totals.count === 1 ? "producto" : "productos"}, total ${formatMoney(totals.subtotal)}`);
        if (!cart.length) {
            cartItems.innerHTML = '<div class="cart-empty">Tu carrito está vacío.</div>';
            whatsappBtn.disabled = true;
            return;
        }
        whatsappBtn.disabled = false;
        cartItems.innerHTML = cart.map((item) => `<div class="cart-item" data-cart-key="${item.key}"><img src="../catalogo/${item.image}" alt="${item.name}"><div><p class="cart-item-name">${item.name}</p><div class="cart-item-meta">Masa: ${item.masa} · ${formatMoney(item.price)}</div><div class="cart-cantidad mt-2"><button type="button" data-cart-minus aria-label="Disminuir">−</button><span>${item.quantity}</span><button type="button" data-cart-plus aria-label="Aumentar">+</button></div></div><button type="button" class="cart-remove" data-cart-remove aria-label="Eliminar">×</button></div>`).join("");
        const skeleton = document.querySelector("#catalogoSkeleton");
        if (skeleton) skeleton.hidden = true;
        cartItems.querySelectorAll("[data-cart-key]").forEach((row) => {
            const key = row.dataset.cartKey;
            row.querySelector("[data-cart-minus]").addEventListener("click", () => changeCartQuantity(key, -1));
            row.querySelector("[data-cart-plus]").addEventListener("click", () => changeCartQuantity(key, 1));
            row.querySelector("[data-cart-remove]").addEventListener("click", () => { cart = cart.filter((item) => item.key !== key); saveCart(); });
        });
    }

    function changeCartQuantity(key, delta) {
        const item = cart.find((entry) => entry.key === key);
        if (!item) return;
        item.quantity += delta;
        if (item.quantity <= 0) cart = cart.filter((entry) => entry.key !== key);
        saveCart();
    }

    function openCart() {
        cartOverlay.classList.add("is-open");
        cartOverlay.setAttribute("aria-hidden", "false");
        cartFab.setAttribute("aria-expanded", "true");
        cartClose.focus();
    }
    function closeCart() {
        cartOverlay.classList.remove("is-open");
        cartOverlay.setAttribute("aria-hidden", "true");
        cartFab.setAttribute("aria-expanded", "false");
        cartFab.focus();
    }

    document.querySelectorAll("[data-filter]").forEach((button) => {
        button.addEventListener("click", () => {
            document.querySelectorAll("[data-filter]").forEach((item) => { const active=item===button; item.classList.toggle("is-active",active); item.setAttribute("aria-pressed",String(active)); });
            const filter=button.dataset.filter;
            grid.querySelectorAll(".pupusa-card-wrap").forEach((card) => card.classList.toggle("is-hidden", filter !== "Todas" && card.dataset.category !== filter));
        });
    });

    cartFab.addEventListener("click", openCart);
    cartClose.addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", (event) => { if (event.target === cartOverlay) closeCart(); });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && cartOverlay.classList.contains("is-open")) closeCart();
    });

    whatsappBtn.addEventListener("click", () => {
        if (!cart.length) return;
        const name=document.querySelector("#orderName").value.trim();
        const notes=document.querySelector("#orderNotes").value.trim();
        const totals=cartTotals();
        const lines=["Hola, quiero hacer este pedido:","",...cart.map((item)=>`• ${item.quantity} x ${item.name} — Masa: ${item.masa} — ${formatMoney(item.price*item.quantity)}`)];
        if(name) lines.push("","Nombre: "+name);
        if(notes) lines.push("Notas: "+notes);
        lines.push("","Total: "+formatMoney(totals.subtotal));
        window.open("https://wa.me/50376894364?text="+encodeURIComponent(lines.join("\n")), "_blank", "noopener,noreferrer");
    });

    renderProducts();
    renderCart();

    document.querySelectorAll(".pupusa-media img").forEach((image) => {
        const revealImage = () => image.classList.add("is-loaded");
        if (image.complete) revealImage();
        else image.addEventListener("load", revealImage, {once:true});
    });

    function openHashCard() {
        const slug=decodeURIComponent(location.hash.replace("#",""));
        if(!slug) return;
        document.querySelectorAll("[data-filter]").forEach((button) => {
            const active=button.dataset.filter==="Todas";
            button.classList.toggle("is-active",active);
            button.setAttribute("aria-pressed",String(active));
        });
        grid.querySelectorAll(".pupusa-card-wrap").forEach((card)=>card.classList.remove("is-hidden"));
        const wrapper=document.getElementById(slug);
        if(!wrapper) return;
        wrapper.scrollIntoView({behavior:"smooth",block:"center"});
        wrapper.classList.add("is-highlighted");
        const card=wrapper.querySelector(".pupusa-card");
        card.classList.add("is-flipped");
        const back=wrapper.querySelector(".pupusa-back");
        const front=wrapper.querySelector(".pupusa-front");
        const infoButton=wrapper.querySelector("[data-info]");
        back.classList.add("is-visible");
        back.setAttribute("aria-hidden","false");
        back.removeAttribute("inert");
        front.setAttribute("aria-hidden","true");
        front.setAttribute("inert","");
        infoButton.setAttribute("aria-expanded","true");
        window.setTimeout(()=>wrapper.classList.remove("is-highlighted"),5000);
    }

    window.requestAnimationFrame(openHashCard);
})();
