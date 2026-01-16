// ===============================
//   DATOS DE EJEMPLO (se pueden cambiar por BD o LocalStorage)
// ===============================
let pedidos = [
    {
        id: "1234",
        cliente: "Juan Pérez",
        fecha: "2023-12-03",
        total: 100,
        estado: "Pendiente",
        detalle: "1 Hamburguesa Sonic, 1 Perro Americano"
    },
    {
        id: "1235",
        cliente: "María Gómez",
        fecha: "2023-12-02",
        total: 200,
        estado: "En preparación",
        detalle: "2 Hamburguesas Sonic"
    },
    {
        id: "1236",
        cliente: "Carlos López",
        fecha: "2023-12-01",
        total: 150,
        estado: "Entregado",
        detalle: "Combo Familiar"
    },
    {
        id: "1237",
        cliente: "Ana Rodríguez",
        fecha: "2023-11-30",
        total: 50,
        estado: "Cancelado",
        detalle: "1 Perro Americano"
    }
];

// ===============================
//   RENDERIZAR TABLA
// ===============================
function renderPedidos() {
    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    pedidos.forEach(p => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>#${p.id}</td>
            <td>${p.cliente}</td>
            <td>${p.fecha}</td>
            <td>$${p.total}</td>
            <td><span class="status-badge ${getStatusClass(p.estado)}">${p.estado}</span></td>
            <td>
                <button class="btn-detail" onclick="verDetalles('${p.id}')">Detalles</button>
                <button class="btn-status" onclick="cambiarEstado('${p.id}')">Estado</button>
            </td>
        `;

        tbody.appendChild(tr);
    });
}

// ===============================
//   STATUS COLORS
// ===============================
function getStatusClass(estado) {
    switch (estado) {
        case "Pendiente": return "status-pendiente";
        case "En preparación": return "status-preparacion";
        case "Entregado": return "status-entregado";
        case "Cancelado": return "status-cancelado";
        default: return "";
    }
}

// ===============================
//   VER DETALLES (MODAL)
// ===============================
function verDetalles(id) {
    const pedido = pedidos.find(p => p.id === id);
    const modal = document.getElementById("orderDetailModal");

    modal.querySelector("h2").textContent = `Pedido #${pedido.id}`;
    modal.querySelector("p").textContent = `
Cliente: ${pedido.cliente}
Fecha: ${pedido.fecha}
Total: $${pedido.total}
Detalle: ${pedido.detalle}
Estado actual: ${pedido.estado}
    `;

    modal.style.display = "block";
}

// Cerrar modal
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("close-button") ||
        e.target.classList.contains("modal")) {
        document.getElementById("orderDetailModal").style.display = "none";
    }
});

// ===============================
//   CAMBIAR ESTADO
// ===============================
function cambiarEstado(id) {
    const pedido = pedidos.find(p => p.id === id);

    const nuevoEstado = prompt(
`Cambiar estado:
1 - Pendiente
2 - En preparación
3 - Entregado
4 - Cancelado`
    );

    const estados = {
        "1": "Pendiente",
        "2": "En preparación",
        "3": "Entregado",
        "4": "Cancelado"
    };

    if (estados[nuevoEstado]) {
        pedido.estado = estados[nuevoEstado];
        renderPedidos();
    } else {
        alert("Estado no válido.");
    }
}

// ===============================
//   INICIALIZAR DESDE index.js
// ===============================
function initPedidos() {
    renderPedidos();
}
