// =========================
//  MENU DEFAULT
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
    return JSON.parse(localStorage.getItem("menuData")) || defaultMenu;
}

function saveMenu(menu) {
    localStorage.setItem("menuData", JSON.stringify(menu));
}

// =========================
//  RENDER ADMIN
// =========================

function renderMenu() {
    const menu = loadMenu();

    fillTable("hamburguesas", "hamburguesas");
    fillTable("perros", "perros");
    fillTable("salchipapas", "salchipapas");
}

function fillTable(category, tbodyId) {
    const menu = loadMenu();
    const tbody = document.getElementById(tbodyId);

    tbody.innerHTML = "";

    menu[category].forEach((item, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${item.nombre}</td>
                <td>$${item.precio.toLocaleString()}</td>
                <td>
                    <button onclick="editItem('${category}', ${index})">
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
    const item = menu[category][index];

    const newName = prompt("Nuevo nombre:", item.nombre);
    if (!newName) return;

    const newPrice = prompt("Nuevo precio:", item.precio);
    if (!newPrice || isNaN(newPrice)) return;

    menu[category][index] = {
        nombre: newName,
        precio: Number(newPrice)
    };

    saveMenu(menu);
    renderMenu();
}

// =========================
//  INIT MENU
// =========================

function initMenu() {
    renderMenu();
}
