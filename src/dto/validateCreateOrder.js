function validationCreateOrder(payload) {
    const errors = []

    if (!payload.customerId) {
        errors.push('Customer ID is required.')
    }

    if (!Array.isArray(payload.items) || payload.items.length === 0) {
    errors.push('At least one item is required.');
}

if (Array.isArray(payload.items)) {
    payload.items.forEach((item, index) => {
        if (!item.itemId) {
            errors.push('Item ${index + 1}: Item ID is required.');
        }

        if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
            errors.push('Item ${index + 1}: Quantity must be a positive integer.');
        }
    });
}

return {
    invalid: error.length === 0
    errors
 };
}

module.exports = { validationCreateOrder};
