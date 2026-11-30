
// =====================================
// BEST CONCRETE SPACER - WEB EFFECTS
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. CUSTOM CURSOR

    const cursor = document.createElement("div");
    cursor.className = "custom-cursor";
    document.body.appendChild(cursor);

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

        document.addEventListener("mousemove", (e) => {
            cursor.style.left = e.clientX + "px";
            cursor.style.top = e.clientY + "px";
        });

        document.querySelectorAll("a, button, .feature, .stat-card, .product-card")
            .forEach(element => {

                element.addEventListener("mouseenter", () => {
                    cursor.classList.add("cursor-hover");
                });

                element.addEventListener("mouseleave", () => {
                    cursor.classList.remove("cursor-hover");
                });

            });

    } else {
        cursor.style.display = "none";
    }


    // 2. SCROLL PROGRESS

    const progress = document.createElement("div");
    progress.className = "scroll-progress";
    document.body.appendChild(progress);

    function updateProgress() {
        const scrollable =
            document.documentElement.scrollHeight - window.innerHeight;

        const percentage = scrollable > 0
            ? (window.scrollY / scrollable) * 100
            : 0;

        progress.style.width = percentage + "%";
    }

    window.addEventListener("scroll", updateProgress);
    updateProgress();


    // BACK TO TOP BUTTON

    const topButton = document.createElement("button");
    topButton.className = "back-to-top";
    topButton.innerHTML = "↑";
    topButton.setAttribute("aria-label", "Вернуться наверх");

    document.body.appendChild(topButton);

    window.addEventListener("scroll", () => {
        topButton.classList.toggle("visible", window.scrollY > 300);
    });

    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });


    // 3. PAGE TRANSITIONS

    const transition = document.createElement("div");
    transition.className = "page-transition";
    document.body.appendChild(transition);

    requestAnimationFrame(() => {
        transition.classList.add("page-loaded");
    });

    document.querySelectorAll("a[href]").forEach(link => {

        link.addEventListener("click", (e) => {

            const url = new URL(link.href, window.location.href);

            if (
                url.origin !== window.location.origin ||
                url.pathname === window.location.pathname && url.hash ||
                link.target === "_blank" ||
                link.hasAttribute("download") ||
                e.ctrlKey || e.metaKey || e.shiftKey || e.altKey ||
                link.getAttribute("href").startsWith("mailto:") ||
                link.getAttribute("href").startsWith("tel:")
            ) {
                return;
            }

            e.preventDefault();

            transition.classList.remove("page-loaded");

            setTimeout(() => {
                window.location.href = url.href;
            }, 450);

        });

    });


    // 4. 3D CARD EFFECT

    const cards = document.querySelectorAll(
        ".feature, .stat-card, .product-card"
    );

    const supports3D =
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (supports3D) {

        cards.forEach(card => {

            card.addEventListener("mousemove", (e) => {

                const rect = card.getBoundingClientRect();

                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -7;
                const rotateY = ((x - centerX) / centerX) * 7;

                card.style.transform =
                    `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

            });

            card.addEventListener("mouseleave", () => {
                card.style.transform =
                    "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
            });

        });

    }

});
