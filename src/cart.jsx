import { createContext, useContext, useState } from 'react';
const CartContext = createContext(null);
export function CartProvider({ children }) {
    const [items, setItems] = useState([]);
    const addItem = (food, qty = 1) => {
        if (!Number.isInteger(qty) || qty < 1 || qty > 99) return;
        setItems(prev => {
            const existing = prev.find(i => i.id === food.id);
            if (existing) {
                return prev.map(i => i.id === food.id ? { ...i, quantity: i.quantity + qty } : i);
            }
            return [...prev, { id: food.id, food, quantity: qty }];
        });
    };
    const removeItem = (id) => setItems(prev => prev.filter(i => i.id !== id));
    const updateQty = (id, qty) => {
        if (!Number.isInteger(qty) || qty > 99) return;
        if (qty <= 0)
            return removeItem(id);
        setItems(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i));
    };
    const clear = () => setItems([]);
    const count = items.reduce((s, i) => s + i.quantity, 0);
    const subtotal = items.reduce((s, i) => s + i.food.price * i.quantity, 0);
    return (<CartContext.Provider value={{ items, addItem, removeItem, updateQty, clear, count, subtotal }}>
      {children}
    </CartContext.Provider>);
}
export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx)
        throw new Error('useCart must be used within CartProvider');
    return ctx;
}
