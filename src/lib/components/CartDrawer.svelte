<script>
  import { cart } from '$lib/stores/cart.js';
  
  export let isOpen = false;
  
  $: cartItems = $cart;
  $: total = cart.getTotal(cartItems);
  $: itemCount = cart.getItemCount(cartItems);
  
  function closeCart() {
    isOpen = false;
  }
  
  function updateQuantity(productId, quantity) {
    cart.updateQuantity(productId, parseInt(quantity));
  }
  
  function removeItem(productId) {
    cart.removeItem(productId);
  }
  
  function proceedToCheckout() {
    // This will be connected to payment provider later
    alert('Checkout functionality will be integrated with Stripe/PayPal in the next step!');
  }
</script>

{#if isOpen}
  <!-- Overlay -->
  <div class="cart-overlay" on:click={closeCart}></div>
  
  <!-- Cart Drawer -->
  <div class="cart-drawer">
    <div class="cart-header">
      <h2>Shopping Cart</h2>
      <button class="close-btn" on:click={closeCart}>✕</button>
    </div>
    
    {#if cartItems.length === 0}
      <div class="empty-cart">
        <p>🌙</p>
        <p>Your cart is empty</p>
        <button class="continue-shopping" on:click={closeCart}>Continue Shopping</button>
      </div>
    {:else}
      <div class="cart-items">
        {#each cartItems as item (item.id)}
          <div class="cart-item">
            <div class="item-icon">{item.icon}</div>
            <div class="item-details">
              <h3>{item.name}</h3>
              <p class="item-phase">{item.phase}</p>
              <p class="item-price">{item.price}</p>
            </div>
            <div class="item-quantity">
              <button on:click={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
              <input 
                type="number" 
                value={item.quantity}
                on:change={(e) => updateQuantity(item.id, e.target.value)}
                min="1"
              />
              <button on:click={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
            <button class="remove-btn" on:click={() => removeItem(item.id)}>Remove</button>
          </div>
        {/each}
      </div>
      
      <div class="cart-footer">
        <div class="cart-summary">
          <div class="summary-row">
            <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
            <span class="price">${total.toFixed(2)}</span>
          </div>
          <div class="summary-row">
            <span>Shipping</span>
            <span class="free">FREE</span>
          </div>
          <div class="summary-row total">
            <span>Total</span>
            <span class="price">${total.toFixed(2)}</span>
          </div>
        </div>
        
        <button class="checkout-btn" on:click={proceedToCheckout}>
          Proceed to Checkout
        </button>
        
        <button class="continue-shopping" on:click={closeCart}>
          Continue Shopping
        </button>
      </div>
    {/if}
  </div>
{/if}

<style>
  .cart-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 9998;
    animation: fadeIn 0.3s ease;
  }
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  .cart-drawer {
    position: fixed;
    top: 0;
    right: 0;
    width: 450px;
    max-width: 90vw;
    height: 100vh;
    background: white;
    z-index: 9999;
    display: flex;
    flex-direction: column;
    box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
    animation: slideIn 0.3s ease;
  }
  
  @keyframes slideIn {
    from { transform: translateX(100%); }
    to { transform: translateX(0); }
  }
  
  .cart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 2rem;
    border-bottom: 1px solid #ebe8e3;
  }
  
  .cart-header h2 {
    font-family: "Cormorant", serif;
    font-size: 1.8rem;
    font-weight: 500;
    color: #2c3828;
  }
  
  .close-btn {
    background: none;
    border: none;
    font-size: 1.5rem;
    color: #6b7759;
    cursor: pointer;
    padding: 0.5rem;
    transition: color 0.3s ease;
  }
  
  .close-btn:hover {
    color: #2c3828;
  }
  
  .empty-cart {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 3rem 2rem;
    text-align: center;
  }
  
  .empty-cart p:first-child {
    font-size: 4rem;
    margin-bottom: 1rem;
  }
  
  .empty-cart p:last-of-type {
    color: #6b7759;
    font-size: 1.1rem;
    margin-bottom: 2rem;
  }
  
  .cart-items {
    flex: 1;
    overflow-y: auto;
    padding: 1.5rem;
  }
  
  .cart-item {
    display: flex;
    gap: 1rem;
    padding: 1.5rem;
    background: #f5f3f0;
    border-radius: 12px;
    margin-bottom: 1rem;
    align-items: center;
  }
  
  .item-icon {
    font-size: 2.5rem;
    width: 60px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: white;
    border-radius: 8px;
  }
  
  .item-details {
    flex: 1;
  }
  
  .item-details h3 {
    font-family: "Cormorant", serif;
    font-size: 1.1rem;
    font-weight: 500;
    color: #2c3828;
    margin-bottom: 0.25rem;
  }
  
  .item-phase {
    font-size: 0.85rem;
    color: #8b9374;
    margin-bottom: 0.5rem;
  }
  
  .item-price {
    font-size: 1rem;
    font-weight: 600;
    color: #5a6b47;
  }
  
  .item-quantity {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }
  
  .item-quantity button {
    width: 32px;
    height: 32px;
    border: 1px solid #dae1cb;
    background: white;
    border-radius: 6px;
    cursor: pointer;
    font-size: 1rem;
    color: #5a6b47;
    transition: all 0.3s ease;
  }
  
  .item-quantity button:hover {
    background: #dae1cb;
  }
  
  .item-quantity input {
    width: 50px;
    height: 32px;
    border: 1px solid #dae1cb;
    border-radius: 6px;
    text-align: center;
    font-family: "Inter", sans-serif;
    font-size: 0.9rem;
  }
  
  .remove-btn {
    background: none;
    border: none;
    color: #8b9374;
    font-size: 0.85rem;
    cursor: pointer;
    padding: 0.5rem;
    transition: color 0.3s ease;
  }
  
  .remove-btn:hover {
    color: #d9534f;
  }
  
  .cart-footer {
    padding: 2rem;
    border-top: 1px solid #ebe8e3;
    background: #fdfcfa;
  }
  
  .cart-summary {
    margin-bottom: 1.5rem;
  }
  
  .summary-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.75rem;
    color: #6b7759;
    font-size: 0.95rem;
  }
  
  .summary-row.total {
    font-size: 1.2rem;
    font-weight: 600;
    color: #2c3828;
    padding-top: 0.75rem;
    border-top: 1px solid #ebe8e3;
    margin-top: 0.75rem;
  }
  
  .summary-row .price {
    color: #5a6b47;
    font-weight: 600;
  }
  
  .summary-row .free {
    color: #7a8f5f;
    font-weight: 600;
  }
  
  .checkout-btn {
    width: 100%;
    padding: 1.2rem;
    background: linear-gradient(135deg, #7a8f5f 0%, #6b7e52 100%);
    color: white;
    border: none;
    border-radius: 50px;
    font-family: "Inter", sans-serif;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-bottom: 1rem;
  }
  
  .checkout-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(122, 143, 95, 0.4);
  }
  
  .continue-shopping {
    width: 100%;
    padding: 1rem;
    background: none;
    color: #6b7759;
    border: 2px solid #ebe8e3;
    border-radius: 50px;
    font-family: "Inter", sans-serif;
    font-size: 0.95rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .continue-shopping:hover {
    border-color: #8b9374;
    color: #5a6b47;
  }
  
  @media (max-width: 768px) {
    .cart-drawer {
      width: 100%;
    }
    
    .cart-item {
      flex-wrap: wrap;
    }
    
    .item-quantity {
      width: 100%;
      justify-content: center;
      margin-top: 0.5rem;
    }
  }
</style>
