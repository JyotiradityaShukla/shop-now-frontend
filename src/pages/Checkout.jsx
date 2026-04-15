import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { placeOrder } from '../api/orders';
import toast from 'react-hot-toast';

const FALLBACK = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600';

const INIT = { name: '', address: '', city: '', zip: '', phone: '' };

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form,     setForm]     = useState(INIT);
  const [loading,  setLoading]  = useState(false);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.address || !form.city || !form.zip || !form.phone) {
      toast.error('Please fill all fields'); return;
    }
    try {
      setLoading(true);
      const { data: order } = await placeOrder({ shipping: form });
      clearCart();
      toast.success('Order placed! 🎉');
      navigate(`/orders/${order.id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart'); return null;
  }

  return (
    <div className="container section">
      <div className="page-header">
        <h1 className="page-title">Checkout</h1>
        <p className="page-subtitle">Complete your shipping details to place the order</p>
      </div>

      <div className="checkout-layout">
        {/* Shipping form */}
        <div className="card" style={{ padding: '28px' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '20px' }}>📦 Shipping Information</h2>
          <form id="checkout-form" className="checkout-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input id="shipping-name" className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label className="form-label">Address</label>
              <input id="shipping-address" className="form-input" name="address" value={form.address} onChange={handleChange} placeholder="123 Main St" required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">City</label>
                <input id="shipping-city" className="form-input" name="city" value={form.city} onChange={handleChange} placeholder="New York" required />
              </div>
              <div className="form-group">
                <label className="form-label">ZIP Code</label>
                <input id="shipping-zip" className="form-input" name="zip" value={form.zip} onChange={handleChange} placeholder="10001" required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input id="shipping-phone" className="form-input" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 555 000 0000" required />
            </div>

            <button
              id="place-order-btn"
              type="submit"
              className="btn btn-primary btn-lg w-full"
              disabled={loading}
              style={{ marginTop: 8 }}
            >
              {loading ? 'Placing Order…' : '✅ Place Order'}
            </button>
          </form>
        </div>

        {/* Order summary */}
        <div>
          <div className="card order-summary" style={{ position: 'sticky', top: '84px' }}>
            <div className="order-summary__title">Order Summary</div>
            {items.map((item) => (
              <div key={item.id} style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'center' }}>
                <img src={item.images?.[0] || FALLBACK} alt={item.name}
                  style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 6 }}
                  onError={(e) => { e.target.src = FALLBACK; }}
                />
                <div style={{ flex: 1, fontSize: '.85rem' }}>
                  <div style={{ fontWeight: 600 }}>{item.name}</div>
                  <div style={{ color: 'var(--clr-muted)' }}>×{item.quantity}</div>
                </div>
                <div style={{ fontWeight: 700, color: 'var(--clr-primary)' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
            <div className="order-summary__total" style={{ marginTop: 12 }}>
              <span>Total</span><span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
