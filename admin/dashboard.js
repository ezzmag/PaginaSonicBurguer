import MenuStorage from './storage.js';

document.addEventListener('DOMContentLoaded', function() {

    // Cargar el dashboard por defecto
    loadPage('dashboard');

    // Manejar clics en la barra lateral
    const sidebarLinks = document.querySelectorAll('.sidebar a[data-page]');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            loadPage(this.dataset.page);
        });
    });

    // ---------------------------
    // CARGAR PÁGINAS DINÁMICAMENTE
    // ---------------------------
    function loadPage(page) {

        // Ruta correcta según tu proyecto
        let url = `./partials/${page}.html`;

        // Excepción del menú (porque no está en partials)
        if (page === 'menu') {
            url = './menu.html';
        }

        fetch(url)
            .then(res => res.text())
            .then(html => {
                document.getElementById('content').innerHTML = html;

                // Detectar si la página cargada es el menú
                if (page === 'menu') {
                    setTimeout(() => {
                        renderMenuTable();
                    }, 50);
                }
            })
            .catch(() => {
                document.getElementById('content').innerHTML = '<p>Error al cargar contenido.</p>';
            });
    }

});

// -------------------------------------------------
// HACER GLOBALES LAS FUNCIONES PARA QUE EL HTML LAS USE
// -------------------------------------------------
window.renderMenuTable = function() {
    const products = MenuStorage.getProducts();
    const tableBody = document.querySelector('.menu-table tbody');

    if (!tableBody) return;

    tableBody.innerHTML = '';

    products.forEach((product, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.nombre}</td>
            <td>${product.descripción}</td>
            <td>${product.precio}</td>
            <td>
                <button onclick="openEditModal(${index})">Editar</button>
                <button onclick="deleteProduct(${index})">Eliminar</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
};

// ----------------------------------------------------
window.deleteProduct = function(index) {
    if (confirm('¿Seguro que quieres eliminar este producto?')) {
        const products = MenuStorage.getProducts();
        products.splice(index, 1);
        MenuStorage.saveProducts(products);
        renderMenuTable();
    }
};

window.openAddModal = function() {
    document.getElementById('addProductModal').style.display = 'block';
};

window.saveNewProduct = function() {
    const nombre = document.getElementById('nombre').value;
    const descripción = document.getElementById('descripción').value;
    const precio = parseFloat(document.getElementById('precio').value);

    if (!nombre || !descripción || isNaN(precio)) {
        alert('Todos los campos son obligatorios.');
        return;
    }

    MenuStorage.addProduct({ nombre, descripción, precio });
    document.getElementById('addProductModal').style.display = 'none';
    renderMenuTable();
};

window.openEditModal = function(index) {
    const products = MenuStorage.getProducts();
    const item = products[index];

    document.getElementById('editNombre').value = item.nombre;
    document.getElementById('editDescripción').value = item.descripción;
    document.getElementById('editPrecio').value = item.precio;

    const modal = document.getElementById('editProductModal');
    modal.dataset.index = index;
    modal.style.display = 'block';
};

window.saveEditedProduct = function() {
    const index = document.getElementById('editProductModal').dataset.index;

    const nombre = document.getElementById('editNombre').value;
    const descripción = document.getElementById('editDescripción').value;
    const precio = parseFloat(document.getElementById('editPrecio').value);

    if (!nombre || !descripción || isNaN(precio)) {
        alert('Todos los campos son obligatorios.');
        return;
    }

    MenuStorage.updateProduct(index, { nombre, descripción, precio });
    document.getElementById('editProductModal').style.display = 'none';
    renderMenuTable();
};
