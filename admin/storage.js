const MenuStorage = {
    getProducts() {
        let products = localStorage.getItem('menuProducts');
        if (!products) {
            products = JSON.stringify([]);
            localStorage.setItem('menuProducts', products);
        }
        return JSON.parse(products);
    },

    saveProducts(products) {
        localStorage.setItem('menuProducts', JSON.stringify(products));
    },

    addProduct(product) {
        const products = this.getProducts();
        products.push(product);
        this.saveProducts(products);
    },

    updateProduct(index, newData) {
        const products = this.getProducts();
        products[index] = newData;
        this.saveProducts(products);
    },

    deleteProduct(index) {
        const products = this.getProducts();
        products.splice(index, 1);
        this.saveProducts(products);
    }
};

export default MenuStorage;