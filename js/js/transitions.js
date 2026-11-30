
document.addEventListener("DOMContentLoaded", () => {

    // Создаём экран перехода
    const transition = document.createElement("div");
    transition.className = "page-transition";
    document.body.appendChild(transition);

    // Плавное появление страницы
    requestAnimationFrame(() => {
        transition.classList.add("page-loaded");
    });

    // Переход по ссылкам
    document.querySelectorAll("a[href]").forEach(link => {

        link.addEventListener("click", (e) => {

            const url = new URL(link.href, window.location.href);

            // Не трогаем внешние ссылки
            if (
                url.origin !== window.location.origin ||
                link.target === "_blank" ||
                link.hasAttribute("download") ||
                e.ctrlKey || e.metaKey || e.shiftKey || e.altKey ||
                link.getAttribute("href").startsWith("#") ||
                link.getAttribute("href").startsWith("mailto:") ||
                link.getAttribute("href").startsWith("tel:") ||
                url.href === window.location.href
            ) {
                return;
            }

            e.preventDefault();

            transition.classList.remove("page-loaded");

            setTimeout(() => {
                window.location.href = url.href;
            }, 500);

        });

    });

});
