import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const FALLBACK = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600';

export default function Cart() {
  const { items, total, loading, updateQty, removeItem } = useCart();
  const navigate = useNavigate();

  const handleUpdate = async (id, qty) => {
    try { await updateQty(id, qty); }
    catch (err) { toast.error(err.response?.data?.message || 'Update failed'); }
  };

  const handleRemove = async (id) => {
    try { await removeItem(id); toast.success('Removed from cart'); }
    catch { toast.error('Failed to remove'); }
  };

  if (loading) return <div className="spinner-wrapper"><div className="spinner" /></div>;

  return (
    <div className="container section">
      <div className="page-header">
        <h1 className="page-title">Shopping Cart</h1>
        <p className="page-subtitle">{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <div className="icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Discover products you'll love.</p>
          <Link to="/" className="btn btn-primary mt-16">Start Shopping</Link>
        </div>
      ) : (
        <div className="cart-layout">
          {/* Items */}
          <div className="card">
            {items.map((item) => (
              <div className="cart-item" key={item.id} id={`cart-item-${item.id}`}>
                <img
                  className="cart-item__img"
                  src={item.images?.[0] || FALLBACK}
                  alt={item.name}
                  onError={(e) => { e.target.src = FALLBACK; }}
                />
                <div className="cart-item__details">
                  <div className="cart-item__name">
                    <Link to={`/products/${item.product_id}`}>{item.name}</Link>
                  </div>
                  <div className="cart-item__price">
                    ${parseFloat(item.price).toFixed(2)} × {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
                  </div>
                  <div className="cart-item__actions">
                    <div className="qty-control">
                      <button className="qty-control__btn" onClick={() => handleUpdate(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>−</button>
                      <span className="qty-control__val">{item.quantity}</span>
                      <button className="qty-control__btn" onClick={() => handleUpdate(item.id, item.quantity + 1)} disabled={item.quantity >= item.stock}>+</button>
                    </div>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleRemove(item.id)}
                      id={`remove-item-${item.id}`}
                    >Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="card order-summary">
            <div className="order-summary__title">Order Summary</div>
            <div className="order-summary__row"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
            <div className="order-summary__row"><span>Shipping</span><span className="badge badge-success">FREE</span></div>
            <div className="order-summary__total"><span>Total</span><span>${total.toFixed(2)}</span></div>
            <button
              id="checkout-btn"
              className="btn btn-primary w-full mt-16"
              style={{ padding: '14px' }}
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
