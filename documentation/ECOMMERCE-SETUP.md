# eCommerce Setup Guide

Your Luna Pura SvelteKit site now has a fully functional shopping cart system! Here's what's been implemented and how to complete the payment integration.

## ✅ What's Been Implemented

### 1. Shopping Cart System
- **Cart Store** (`src/lib/stores/cart.js`)
  - Add items to cart
  - Update quantities
  - Remove items
  - Calculate totals
  - Persistent state management

### 2. Cart Drawer Component
- Slide-out cart interface
- Real-time cart updates
  - Quantity adjustments
  - Item removal
  - Price calculations
- Empty cart state
- Responsive design

### 3. Product Integration
- Cart button in navigation with item count badge
- "Add to Cart" functionality on all products
- Product data structure ready for eCommerce

## 🎯 Features

- **Cart Badge**: Shows number of items in navigation
- **Cart Drawer**: Slide-out panel with full cart management
- **Quantity Control**: Increase/decrease quantities per item
- **Remove Items**: Delete products from cart
- **Free Shipping**: Already configured
- **Responsive**: Works on all devices

## 💳 Next Steps: Payment Integration

### Option 1: Stripe Integration (Recommended)

Stripe is perfect for direct payments and subscriptions.

#### Installation

```bash
npm install @stripe/stripe-js stripe
```

#### Setup

1. **Get Stripe Keys**
   - Sign up at https://stripe.com
   - Get your publishable and secret keys from Dashboard

2. **Add Environment Variables**

Create `.env` file:
```env
PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

3. **Create Checkout Route**

Create `src/routes/api/create-checkout/+server.js`:
```javascript
import Stripe from 'stripe';
import { STRIPE_SECRET_KEY } from '$env/static/private';
import { json } from '@sveltejs/kit';

const stripe = new Stripe(STRIPE_SECRET_KEY);

export async function POST({ request }) {
  try {
    const { items } = await request.json();
    
    const lineItems = items.map(item => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
          description: item.phase,
        },
        unit_amount: parseInt(item.price.replace('$', '')) * 100,
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${request.headers.get('origin')}/success`,
      cancel_url: `${request.headers.get('origin')}/`,
      shipping_address_collection: {
        allowed_countries: ['US'],
      },
    });

    return json({ url: session.url });
  } catch (error) {
    console.error('Stripe error:', error);
    return json({ error: error.message }, { status: 500 });
  }
}
```

4. **Update CartDrawer Component**

Replace the `proceedToCheckout` function in `src/lib/components/CartDrawer.svelte`:

```javascript
async function proceedToCheckout() {
  try {
    const response = await fetch('/api/create-checkout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        items: cartItems
      })
    });

    const { url } = await response.json();
    
    if (url) {
      window.location.href = url;
    }
  } catch (error) {
    alert('Error processing checkout. Please try again.');
    console.error(error);
  }
}
```

5. **Create Success Page**

Create `src/routes/success/+page.svelte`:
```svelte
<script>
  import { onMount } from 'svelte';
  import { cart } from '$lib/stores/cart.js';
  
  onMount(() => {
    // Clear cart after successful payment
    cart.clear();
  });
</script>

<div class="success-container">
  <h1>🌙 Thank You for Your Order!</h1>
  <p>Your lunar water is on its way!</p>
  <p>You'll receive a confirmation email shortly.</p>
  <a href="/">Return to Home</a>
</div>

<style>
  .success-container {
    max-width: 600px;
    margin: 10rem auto;
    padding: 3rem;
    text-align: center;
  }
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: #2c3828;
  }
  
  p {
    font-size: 1.2rem;
    color: #6b7759;
    margin: 1rem 0;
  }
  
  a {
    display: inline-block;
    margin-top: 2rem;
    padding: 1rem 2rem;
    background: linear-gradient(135deg, #7a8f5f 0%, #6b7e52 100%);
    color: white;
    text-decoration: none;
    border-radius: 50px;
  }
</style>
```

### Option 2: PayPal Integration

#### Installation

```bash
npm install @paypal/checkout-server-sdk
```

#### Setup

1. **Get PayPal Credentials**
   - Sign up at https://developer.paypal.com
   - Create an app to get Client ID and Secret

2. **Add Environment Variables**

```env
PUBLIC_PAYPAL_CLIENT_ID=your_client_id
PAYPAL_CLIENT_SECRET=your_secret
```

3. **Create PayPal Checkout Route**

Create `src/routes/api/paypal-checkout/+server.js`:
```javascript
import paypal from '@paypal/checkout-server-sdk';
import { PAYPAL_CLIENT_SECRET } from '$env/static/private';
import { PUBLIC_PAYPAL_CLIENT_ID } from '$env/static/public';
import { json } from '@sveltejs/kit';

function environment() {
  const clientId = PUBLIC_PAYPAL_CLIENT_ID;
  const clientSecret = PAYPAL_CLIENT_SECRET;
  
  return new paypal.core.SandboxEnvironment(clientId, clientSecret);
  // For production: return new paypal.core.LiveEnvironment(clientId, clientSecret);
}

const client = new paypal.core.PayPalHttpClient(environment());

export async function POST({ request }) {
  const { items } = await request.json();
  
  const total = items.reduce((sum, item) => {
    return sum + (parseFloat(item.price.replace('$', '')) * item.quantity);
  }, 0);
  
  const requestOrder = new paypal.orders.OrdersCreateRequest();
  requestOrder.prefer('return=representation');
  requestOrder.requestBody({
    intent: 'CAPTURE',
    purchase_units: [{
      amount: {
        currency_code: 'USD',
        value: total.toFixed(2)
      }
    }]
  });
  
  try {
    const order = await client.execute(requestOrder);
    return json({ id: order.result.id });
  } catch (error) {
    console.error(error);
    return json({ error: error.message }, { status: 500 });
  }
}
```

## 📦 Shipping Integration

### Recommended: ShipStation

1. Sign up at https://shipstation.com
2. Install npm package: `npm install shipstation-node`
3. Create order fulfillment endpoint
4. Auto-generate shipping labels
5. Track shipments

## 💼 Additional Features to Consider

### 1. Product Variants
- Different bottle sizes
- Subscription options
- Gift sets

### 2. Discount Codes
```javascript
// Add to cart store
applyDiscount: (code) => update(state => ({
  ...state,
  discountCode: code,
  discount: calculateDiscount(code)
}))
```

### 3. Tax Calculation
- Use Stripe Tax or TaxJar
- Automatic tax calculation by location

### 4. Inventory Management
- Track stock levels
- Out of stock notifications
- Low stock warnings

### 5. Order Management Dashboard
- Create admin panel with SvelteKit
- View orders
- Process refunds
- Customer management

## 🔐 Security Best Practices

1. **Never expose secret keys** - Use environment variables
2. **Validate on server** - Always verify payments server-side
3. **Use HTTPS** - Required for payment processing
4. **PCI Compliance** - Let Stripe/PayPal handle card data
5. **Rate limiting** - Prevent abuse of checkout endpoints

## 🚀 Deployment Checklist

- [ ] Set up production environment variables on Vercel
- [ ] Switch to production API keys (Stripe/PayPal)
- [ ] Test checkout flow thoroughly
- [ ] Set up webhook handlers for payment confirmations
- [ ] Configure proper error handling
- [ ] Set up order confirmation emails
- [ ] Test on multiple devices and browsers
- [ ] Enable Stripe Radar for fraud detection
- [ ] Set up analytics (Google Analytics, Plausible, etc.)

## 📧 Email Notifications

### Recommended: Resend or SendGrid

```bash
npm install resend
```

Create email service:
```javascript
// src/lib/email.js
import { Resend } from 'resend';
import { RESEND_API_KEY } from '$env/static/private';

const resend = new Resend(RESEND_API_KEY);

export async function sendOrderConfirmation(order) {
  await resend.emails.send({
    from: 'Luna Pura <orders@lunapura.com>',
    to: order.customerEmail,
    subject: '🌙 Your Luna Pura Order Confirmation',
    html: `
      <h1>Thank you for your order!</h1>
      <p>Order #${order.id}</p>
      <!-- Add order details -->
    `
  });
}
```

## 🎨 Additional UI Enhancements

1. **Loading States** - Show spinners during checkout
2. **Toast Notifications** - Success/error messages
3. **Mini Cart Preview** - Hover preview in navigation
4. **Wishlist** - Save items for later
5. **Product Reviews** - Customer testimonials

## 📊 Analytics Integration

### Google Analytics 4

Add to `src/app.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

Track add to cart events:
```javascript
function handleAddToCart(product) {
  cart.addItem(product);
  cartOpen = true;
  
  // Track event
  gtag('event', 'add_to_cart', {
    currency: 'USD',
    value: parseFloat(product.price.replace('$', '')),
    items: [{
      item_id: product.id,
      item_name: product.name,
      price: parseFloat(product.price.replace('$', ''))
    }]
  });
}
```

## 🛟 Support

For questions about:
- **Stripe**: https://stripe.com/docs
- **PayPal**: https://developer.paypal.com/docs
- **SvelteKit**: https://kit.svelte.dev/docs
- **Vercel**: https://vercel.com/docs

## 📝 Testing Payment Flow

1. Use Stripe test cards:
   - Success: `4242 4242 4242 4242`
   - Decline: `4000 0000 0000 0002`
   - Any future expiry date
   - Any 3-digit CVC

2. Test all scenarios:
   - Successful payment
   - Failed payment
   - Canceled checkout
   - Back button during checkout
   - Multiple items
   - Quantity changes

Your Luna Pura store is now ready for eCommerce! 🌙✨
