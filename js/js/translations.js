
document.addEventListener("DOMContentLoaded", () => {

    const translations = {
        ru: {
            home: "Главная",
            catalog: "Каталог",
            cart: "Корзина",
            delivery: "Доставка",
            certificates: "Сертификаты",
            contacts: "Контакты",
            heroTitle: "КАЧЕСТВО, КОТОРОМУ ДОВЕРЯЮТ",
            heroText: "Производство бетонных фиксаторов арматуры.",
            heroButton: "Смотреть каталог",
            worldwide: "Доставка по всему миру",
            advantages: "Наши преимущества",
            factory: "Прямо с завода",
            quality: "Контроль качества",
            products: "Наша продукция"
        },

        en: {
            home: "Home",
            catalog: "Catalog",
            cart: "Cart",
            delivery: "Delivery",
            certificates: "Certificates",
            contacts: "Contacts",
            heroTitle: "QUALITY YOU CAN TRUST",
            heroText: "Production of concrete reinforcement spacers.",
            heroButton: "View catalog",
            worldwide: "Worldwide delivery",
            advantages: "Our advantages",
            factory: "Direct from factory",
            quality: "Quality control",
            products: "Our products"
        },

        uz: {
            home: "Bosh sahifa",
            catalog: "Katalog",
            cart: "Savatcha",
            delivery: "Yetkazib berish",
            certificates: "Sertifikatlar",
            contacts: "Aloqa",
            heroTitle: "ISHONCHLI SIFAT",
            heroText: "Armatura uchun beton fiksatorlar ishlab chiqarish.",
            heroButton: "Katalogni ko'rish",
            worldwide: "Butun dunyo bo'ylab yetkazib berish",
            advantages: "Bizning afzalliklarimiz",
            factory: "To'g'ridan-to'g'ri zavoddan",
            quality: "Sifat nazorati",
            products: "Mahsulotlarimiz"
        }
    };

    function setLanguage(lang) {

        if (!translations[lang]) return;

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;

            if (translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });

        document.querySelectorAll(".language-btn").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.lang === lang
            );
        });

        localStorage.setItem("siteLanguage", lang);
        document.documentElement.lang = lang;
    }

    document.querySelectorAll(".language-btn").forEach(button => {
        button.addEventListener("click", () => {
            setLanguage(button.dataset.lang);
        });
    });

    const savedLanguage = localStorage.getItem("siteLanguage") || "ru";
    setLanguage(savedLanguage);

});
