// menu-cliente.js

function updatePublicMenu() {
    // Get menu data from localStorage
    const menuData = JSON.parse(localStorage.getItem('menuData'));

    // Check if menuData exists
    if (menuData) {
        for (const category in menuData) {
            const items = menuData[category];
            items.forEach(item => {
                // Find menu items by name
                const menuItemNameElements = document.querySelectorAll('.menu-item-name');
                menuItemNameElements.forEach(element => {
                    // Check if the element's text content matches the item name
                    if (element.textContent.trim() === item.name) {
                        // Update the name
                        element.textContent = item.name;

                        // Find the corresponding price element (assuming it's a sibling)
                        const priceElement = element.nextElementSibling;
                        // Check if the price element exists and has the correct class
                        if (priceElement && priceElement.classList.contains('menu-price')) {
                            priceElement.textContent = `$${item.price}`;
                        }
                    }
                });
            });
        }
    }
}

// Run the update when the page loads
window.onload = updatePublicMenu;

// Also run the update when the storage changes (in case the admin panel is open in another tab)
window.addEventListener('storage', updatePublicMenu);