// ===============================
//      LOCALSTORAGE
// ===============================

function loadFeaturedProducts() {
    const products = localStorage.getItem("featuredProducts");
    return products ? JSON.parse(products) : [];
}

function saveFeaturedProducts(products) {
    localStorage.setItem("featuredProducts", JSON.stringify(products));
}

// ===============================
//      ABRIR / CERRAR MODALES
// ===============================

function openAddModal() {
    document.getElementById("addModal").style.display = "block";
}

function closeAddModal() {
    document.getElementById("addModal").style.display = "none";
}

function openEditModal() {
    document.getElementById("editModal").style.display = "block";
}

function closeEditModal() {
    document.getElementById("editModal").style.display = "none";
}

// ===============================
//      AGREGAR
// ===============================

function addFeaturedProduct() {
    const nombre = document.getElementById("nombre").value.trim();
    const descripcion = document.getElementById("descripcion").value.trim();
    const precio = document.getElementById("precio").value.trim();
    let imagen = document.getElementById("imagen").value.trim();

    if (!nombre || !descripcion || !precio) {
        alert("Todos los campos son obligatorios");
        return;
    }

    if (imagen && !imagen.includes("/")) {
        imagen = "img/" + imagen;
    }

    const newProduct = { nombre, descripcion, precio, imagen };

    const products = loadFeaturedProducts();
    products.push(newProduct);

    saveFeaturedProducts(products);
    renderTable();
    closeAddModal();
}

// ===============================
//      ELIMINAR
// ===============================

function deleteFeaturedProduct(index) {
    const products = loadFeaturedProducts();
    products.splice(index, 1);
    saveFeaturedProducts(products);
    renderTable();
}

// ===============================
//      EDITAR
// ===============================

function editFeaturedProduct(index) {
    const products = loadFeaturedProducts();
    const product = products[index];

    document.getElementById("edit-index").value = index;
    document.getElementById("edit-nombre").value = product.nombre;
    document.getElementById("edit-descripcion").value = product.descripcion;
    document.getElementById("edit-precio").value = product.precio;
    document.getElementById("edit-imagen").value = product.imagen;

    openEditModal();
}

function updateFeaturedProduct() {
    const index = document.getElementById("edit-index").value;

    const nombre = document.getElementById("edit-nombre").value.trim();
    const descripcion = document.getElementById("edit-descripcion").value.trim();
    const precio = document.getElementById("edit-precio").value.trim();
    let imagen = document.getElementById("edit-imagen").value.trim();

    if (imagen && !imagen.includes("/")) {
        imagen = "img/" + imagen;
    }

    const products = loadFeaturedProducts();
    products[index] = { nombre, descripcion, precio, imagen };

    saveFeaturedProducts(products);
    renderTable();
    closeEditModal();
}

// ===============================
//      RENDER TABLE
// ===============================

function renderTable() {
    const tableBody = document.querySelector("#productosEstrellaTable tbody");

    if (!tableBody) return;

    tableBody.innerHTML = "";

    const products = loadFeaturedProducts();

    products.forEach((product, index) => {
        const imgSrc = product.imagen || "img/default.png";

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${product.nombre}</td>
            <td>${product.descripcion}</td>
            <td>$${product.precio}</td>
            <td><img src="${imgSrc}" style="width:60px; height:60px; border-radius:6px;"></td>
            <td>
                <button class="btn btn-edit" onclick="editFeaturedProduct(${index})">Editar</button>
                <button class="btn btn-delete" onclick="deleteFeaturedProduct(${index})">Eliminar</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// ===============================
//      INICIALIZADOR
// ===============================
function initProductosEstrella() {
    console.log("Cargando Productos Estrella...");
    renderTable();

    // Asegura que los modales funcionen
    window.openAddModal = openAddModal;
    window.closeAddModal = closeAddModal;
    window.openEditModal = openEditModal;
    window.closeEditModal = closeEditModal;
}
