const STORAGE_KEY = "products";

document.addEventListener("DOMContentLoaded", fetchProducts);

function getProductsFromStorage() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveProductsToStorage(products) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function fetchProducts() {
    const products = getProductsFromStorage();
    const body = document.getElementById("productTableBody");
    body.innerHTML = "";
    let counter = 0;

    products.forEach(product => {
        body.innerHTML += `
<tr class="text-center">
<td class="border p-2">${++counter}</td>
<td class="border p-2">${product.name}</td>
<td class="border p-2">${product.brand}</td>
<td class="border p-2">${product.price}</td>
<td class="border p-2">
<button onclick="openEditModal(${product.id}, '${product.name}', '${product.brand}', ${product.price})"
class="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">Edit</button>
<button onclick="deleteProduct(${product.id})"
class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
</td>
</tr>`;
    });
}

function openCreateModal() {
    document.getElementById("productForm").reset();
    document.getElementById("productId").value = "";
    document.getElementById("modalTitle").innerText = "Add Product";
    document.getElementById("productModal").classList.remove("hidden");
}

function openEditModal(id, name, brand, price) {
    document.getElementById("productId").value = id;
    document.getElementById("productName").value = name;
    document.getElementById("productBrand").value = brand;
    document.getElementById("productPrice").value = price;
    document.getElementById("modalTitle").innerText = "Edit Product";
    document.getElementById("productModal").classList.remove("hidden");
}

function closeModal() {
    document.getElementById("productModal").classList.add("hidden");
}

function saveProduct(e) {
    e.preventDefault();

    const id = document.getElementById("productId").value;
    const name = document.getElementById("productName").value;
    const brand = document.getElementById("productBrand").value;
    const price = parseFloat(document.getElementById("productPrice").value);

    const products = getProductsFromStorage();

    if (id) {
        // Update existing
        const index = products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            products[index] = { id: parseInt(id), name, brand, price };
        }
    } else {
        // Add new
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: newId, name, brand, price });
    }

    saveProductsToStorage(products);
    closeModal();
    fetchProducts();
}

function deleteProduct(id) {
    if (!confirm("Delete this product?")) return;
    const products = getProductsFromStorage().filter(p => p.id !== id);
    saveProductsToStorage(products);
    fetchProducts();
}
