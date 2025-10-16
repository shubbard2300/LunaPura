import { writable } from 'svelte/store';

function createCart() {
	const { subscribe, set, update } = writable([]);

	return {
		subscribe,
		addItem: (product) => update(items => {
			const existingItem = items.find(item => item.id === product.id);
			
			if (existingItem) {
				return items.map(item =>
					item.id === product.id
						? { ...item, quantity: item.quantity + 1 }
						: item
				);
			}
			
			return [...items, { ...product, quantity: 1 }];
		}),
		removeItem: (productId) => update(items => 
			items.filter(item => item.id !== productId)
		),
		updateQuantity: (productId, quantity) => update(items =>
			quantity <= 0
				? items.filter(item => item.id !== productId)
				: items.map(item =>
					item.id === productId
						? { ...item, quantity }
						: item
				)
		),
		clear: () => set([]),
		getTotal: (items) => {
			return items.reduce((total, item) => {
				const price = parseFloat(item.price.replace('$', ''));
				return total + (price * item.quantity);
			}, 0);
		},
		getItemCount: (items) => {
			return items.reduce((count, item) => count + item.quantity, 0);
		}
	};
}

export const cart = createCart();
