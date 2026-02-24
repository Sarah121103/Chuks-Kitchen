// Cart functionality

document.addEventListener('DOMContentLoaded', function() {
    // Get all cart items
    const cartItems = document.querySelectorAll('.cart-item');
    
    cartItems.forEach(item => {
        const minusBtn = item.querySelector('.minus-btn');
        const plusBtn = item.querySelector('.plus-btn');
        const quantitySpan = item.querySelector('.quantity');
        const removeBtn = item.querySelector('.remove-btn');
        const priceSpan = item.querySelector('.price');
        
        // Get base price (remove ₦ and commas)
        const basePrice = parseInt(priceSpan.textContent.replace('₦', '').replace(',', ''));
        
        // Increase quantity
        plusBtn.addEventListener('click', () => {
            let quantity = parseInt(quantitySpan.textContent);
            quantity++;
            quantitySpan.textContent = quantity;
            updatePrice(priceSpan, basePrice, quantity);
            updateTotals();
        });
        
        // Decrease quantity
        minusBtn.addEventListener('click', () => {
            let quantity = parseInt(quantitySpan.textContent);
            if (quantity > 1) {
                quantity--;
                quantitySpan.textContent = quantity;
                updatePrice(priceSpan, basePrice, quantity);
                updateTotals();
            }
        });
        
        // Remove item
        removeBtn.addEventListener('click', () => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(100px)';
            setTimeout(() => {
                item.remove();
                updateTotals();
                checkEmptyCart();
            }, 300);
        });
    });
    
    // Update item price based on quantity
    function updatePrice(priceSpan, basePrice, quantity) {
        const newPrice = basePrice * quantity;
        priceSpan.textContent = `₦${newPrice.toLocaleString()}`;
    }
    
    // Update subtotal and total
    function updateTotals() {
        const remainingItems = document.querySelectorAll('.cart-item');
        let subtotal = 0;
        
        remainingItems.forEach(item => {
            const priceText = item.querySelector('.price').textContent;
            const price = parseInt(priceText.replace('₦', '').replace(',', ''));
            subtotal += price;
        });
        
        const deliveryFee = 1500;
        const total = subtotal + deliveryFee;
        
        // Update display
        const subtotalEl = document.getElementById('subtotal');
        const totalEl = document.getElementById('total');
        
        if (subtotalEl) subtotalEl.textContent = `₦${subtotal.toLocaleString()}`;
        if (totalEl) totalEl.textContent = `₦${total.toLocaleString()}`;
    }
    
    // Check if cart is empty
    function checkEmptyCart() {
        const remainingItems = document.querySelectorAll('.cart-item');
        if (remainingItems.length === 0) {
            const cartItemsContainer = document.getElementById('cartItems');
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">🛒</div>
                    <p class="empty-cart-text">Your cart is empty</p>
                    <a href="explore.html" class="btn btn-primary">Continue Shopping</a>
                </div>
            `;
            
            // Hide cart summary
            const summary = document.querySelector('.cart-summary');
            if (summary) summary.style.display = 'none';
        }
    }
    
    // Checkout button
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            alert('Checkout functionality would go here!\n\nThis is a frontend-only demo.');
        });
    }
    
    // Initialize totals on page load
    updateTotals();
});