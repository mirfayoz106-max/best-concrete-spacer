
export function openModal(product) {
    const modal = document.getElementById("product-modal");
    const body = document.getElementById("modal-body");

    const image = document.createElement("img");
    image.className = "modal-image";
    image.src = product.image;
    image.alt = product.name;

    const title = document.createElement("h2");
    title.textContent = product.name;

    const category = document.createElement("span");
    category.className = "eyebrow";
    category.textContent = product.category;

    const description = document.createElement("p");
    description.textContent = product.description;

    const size = document.createElement("h3");
    size.style.color = "#f2a52b";
    size.style.marginTop = "20px";
    size.textContent = "Размер: " + product.size;

    body.replaceChildren(image, category, title, description, size);

    modal.classList.add("open");
}

export function closeModal() {
    document.getElementById("product-modal")
        .classList.remove("open");
}
