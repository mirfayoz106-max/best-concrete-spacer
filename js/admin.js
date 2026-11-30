
// ПРОВЕРКА ВХОДА

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;
        const error = document.getElementById("errorMessage");

        if (username === "mirfayoz1" && password === "100913") {
            sessionStorage.setItem("adminLoggedIn", "true");
            window.location.href = "admin.html";
        } else {
            error.textContent = "Неверный логин или пароль!";
        }
    });
}

// ЗАЩИТА СТРАНИЦЫ ADMIN

if (window.location.pathname.endsWith("/admin.html")) {
    if (sessionStorage.getItem("adminLoggedIn") !== "true") {
        window.location.href = "admin-login.html";
    }
}

// ТОВАРЫ

const defaultProducts = [
    { id: 1, name: "Фиксатор 25 мм", size: "25 мм" },
    { id: 2, name: "Фиксатор 30 мм", size: "30 мм" },
    { id: 3, name: "Фиксатор 40 мм", size: "40 мм" },
    { id: 4, name: "Фиксатор 50 мм", size: "50 мм" },
    { id: 5, name: "Фиксатор 50 ВП", size: "50 ВП" },
    { id: 6, name: "Универсальный фиксатор", size: "Универсальный" }
];

let products = [];

try {
    const saved = localStorage.getItem("bestConcreteProducts");
    products = saved ? JSON.parse(saved) : defaultProducts;
    if (!Array.isArray(products)) products = defaultProducts;
} catch {
    products = defaultProducts;
}

const form = document.getElementById("productForm");

if (form) {
    const nameInput = document.getElementById("productName");
    const sizeInput = document.getElementById("productSize");
    const editId = document.getElementById("editId");
    const saveButton = document.getElementById("saveButton");
    const cancelButton = document.getElementById("cancelButton");
    const productList = document.getElementById("productList");
    const totalProducts = document.getElementById("totalProducts");

    function saveProducts() {
        localStorage.setItem("bestConcreteProducts", JSON.stringify(products));
    }

    function renderProducts() {
        productList.innerHTML = "";
        totalProducts.textContent = products.length;

        products.forEach(product => {
            const item = document.createElement("div");
            item.className = "product-row";

            const info = document.createElement("div");
            const title = document.createElement("strong");
            title.textContent = product.name;

            const size = document.createElement("p");
            size.textContent = product.size;

            info.append(title, size);

            const actions = document.createElement("div");
            actions.className = "product-actions";

            const editButton = document.createElement("button");
            editButton.textContent = "Изменить";
            editButton.className = "edit-btn";
            editButton.onclick = () => editProduct(product.id);

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Удалить";
            deleteButton.className = "delete-btn";
            deleteButton.onclick = () => deleteProduct(product.id);

            actions.append(editButton, deleteButton);
            item.append(info, actions);
            productList.append(item);
        });
    }

    function editProduct(id) {
        const product = products.find(item => item.id === id);
        if (!product) return;

        nameInput.value = product.name;
        sizeInput.value = product.size;
        editId.value = product.id;

        saveButton.textContent = "Сохранить изменения";
        cancelButton.style.display = "inline-block";
    }

    function deleteProduct(id) {
        if (!confirm("Удалить этот товар?")) return;

        products = products.filter(item => item.id !== id);
        saveProducts();
        renderProducts();
        resetForm();
    }

    function resetForm() {
        form.reset();
        editId.value = "";
        saveButton.textContent = "Добавить товар";
        cancelButton.style.display = "none";
    }

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = nameInput.value.trim();
        const size = sizeInput.value.trim();

        if (!name || !size) return;

        if (editId.value) {
            const id = Number(editId.value);
            products = products.map(product =>
                product.id === id ? { ...product, name, size } : product
            );
        } else {
            products.push({
                id: Date.now(),
                name,
                size
            });
        }

        saveProducts();
        renderProducts();
        resetForm();
    });

    cancelButton.addEventListener("click", resetForm);

    renderProducts();
    resetForm();
}

// ВЫХОД

function logout() {
    sessionStorage.removeItem("adminLoggedIn");
    window.location.href = "admin-login.html";
}
