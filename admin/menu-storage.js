// =========================
//  MENU DEFAULT (original)
// =========================

const defaultMenu = {
    hamburguesas: [
        { nombre: "Sencilla", precio: 5000 },
        { nombre: "Con huevo", precio: 6000 },
        { nombre: "Con tocineta", precio: 7000 },
        { nombre: "Mixta", precio: 8000 },
        { nombre: "Doble carne", precio: 8000 },
        { nombre: "Sónica", precio: 12000 }
    ],
    perros: [
        { nombre: "Sencillo", precio: 3000 },
        { nombre: "Doble salchicha", precio: 4500 },
        { nombre: "Americano", precio: 6000 },
        { nombre: "Sónico", precio: 8000 }
    ],
    salchipapas: [
        { nombre: "Personal (1 persona)", precio: 10000 },
        { nombre: "Acompañada (2 personas)", precio: 18000 },
        { nombre: "Salchipollo (1 persona)", precio: 13000 },
        { nombre: "Salchipollo (2 personas)", precio: 25000 },
        { nombre: "Picada", precio: 30000 }
    ]
};

// =========================
//  LOCAL STORAGE
// =========================

function loadMenu() {
    const saved = localStorage.getItem("menuData");
    return saved ? JSON.parse(saved) : defaultMenu;
}

function saveMenu(menu) {
    localStorage.setItem("menuData", JSON.stringify(menu));
}

// =========================
//  RENDER ADMIN TABLE
// =========================

function initMenu() {
    const menu = loadMenu();

    renderTable("hamburguesas", menu.hamburguesas);
    renderTable("perros", menu.perros);
    renderTable("salchipapas", menu.salchipapas);
}

function renderTable(category, items) {
    const tableBody = document.querySelector(`#table-${category} tbody`);
    tableBody.innerHTML = "";

    items.forEach((item, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${item.nombre}</td>
                <td>$${item.precio}</td>
                <td>
                    <button class="btn-edit" onclick="editItem('${category}', ${index})">
                        Editar
                    </button>
                </td>
            </tr>
        `;
    });
}

// =========================
//  EDITAR ITEM
// =========================

function editItem(category, index) {
    const menu = loadMenu();
    const product = menu[category][index];

    const nuevoNombre = prompt("Nuevo nombre:", product.nombre);
    if (nuevoNombre === null) return;

    const nuevoPrecio = prompt("Nuevo precio:", product.precio);
    if (nuevoPrecio === null) return;

    menu[category][index] = {
        nombre: nuevoNombre,
        precio: Number(nuevoPrecio)
    };

    saveMenu(menu);
    initMenu();

    alert("Menú actualizado correctamente.");
}
