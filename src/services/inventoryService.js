class InventoryService {
    constructor() {
        this.inventory = {};
        this.stores = [];
    }

    addStore(storeId) {
        if (!this.stores.includes(storeId)) {
            this.stores.push(storeId);
            this.inventory[storeId] = {};
        }
    }

    addProduct(storeId, productId, quantity) {
        if (!this.inventory[storeId]) {
            throw new Error('Store not found.');
        }
        this.inventory[storeId][productId] = (this.inventory[storeId][productId] || 0) + quantity;
    }

    removeProduct(storeId, productId, quantity) {
        if (!this.inventory[storeId] || !this.inventory[storeId][productId]) {
            throw new Error('Product not found.');
        }
        this.inventory[storeId][productId] -= quantity;
        if (this.inventory[storeId][productId] < 0) {
            this.inventory[storeId][productId] = 0;
        }
    }

    getInventory(storeId) {
        return this.inventory[storeId] || {};
    }

    syncInventory() {
        // Logic to sync inventory across all stores.
        // This could involve API calls to another service or database updates.
    }

    checkLowStock(storeId, threshold) {
        const lowStockItems = Object.keys(this.inventory[storeId]).filter(productId => {
            return this.inventory[storeId][productId] < threshold;
        });
        return lowStockItems;
    }
}

module.exports = InventoryService;