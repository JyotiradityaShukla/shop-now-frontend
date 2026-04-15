import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getCart, addToCart, updateCartItem, removeCartItem } from '../api/cart';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [items, setItems]   = useState([]);
  const [total, setTotal]   = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) { setItems([]); setTotal(0); return; }
    try {
      setLoading(true);
      const { data } = await getCart();
      setItems(data.items);
      setTotal(data.total);
    } catch { /* silently ignore */ }
    finally { setLoading(false); }
  }, [isAuthenticated]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const addItem = async (product_id, quantity = 1) => {
    await addToCart({ product_id, quantity });
    await fetchCart();
  };

  const updateQty = async (id, quantity) => {
    await updateCartItem(id, quantity);
    await fetchCart();
  };

  const removeItem = async (id) => {
    await removeCartItem(id);
    await fetchCart();
  };

  const clearCart = () => { setItems([]); setTotal(0); };

  const cartCount = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, total, cartCount, loading, addItem, updateQty, removeItem, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
