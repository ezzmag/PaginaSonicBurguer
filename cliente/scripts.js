// cliente/scripts.js

function renderPublicMenu() {
    const menuData = JSON.parse(localStorage.getItem('menuData')) || getDefaultMenu();
    const publicMenuContainer = document.getElementById('publicMenuContainer');
    publicMenuContainer.innerHTML = '';

    for (const category in menuData) {
        const categoryDiv = document.createElement('div');
        categoryDiv.innerHTML = `<h3>${category}</h3>`;

        const itemsList = document.createElement('ul');
        for (let i = 0; i < menuData[category].length; i++) {
            const item = menuData[category][i];
            const listItem = document.createElement('li');
            listItem.innerHTML = `${item.name} - $${item.price}`;
            itemsList.appendChild(listItem);
        }
        categoryDiv.appendChild(itemsList);
        publicMenuContainer.appendChild(categoryDiv);
    }
}

function getDefaultMenu() {
    return {
        "Hamburguesas": [
            { "name": "Hamburguesa Clásica", "price": "10" },
            { "name": "Hamburguesa Doble", "price": "15" }
        ],
        "Perros": [
            { "name": "Perro Sencillo", "price": "8" },
            { "name": "Perro Especial", "price": "12" }
        ],
        "Salchipapas": [
            { "name": "Salchipapa Sencilla", "price": "7" },
            { "name": "Salchipapa Especial", "price": "11" }
        ]
    };
}

// Initialize the public menu when the page loads
window.onload = renderPublicMenu;