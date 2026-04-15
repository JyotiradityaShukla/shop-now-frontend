import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrderById } from '../api/orders';

const FALLBACK = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600';

export default function Confirmation() {
  const { id } = useParams();
  const [order,   setOrder]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrderById(id)
      .then(({ data }) => setOrder(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="spinner-wrapper"><div className="spinner" /></div>;

  return (
    <div className="container">
      <div className="confirmation">
        <div className="confirmation__icon">🎉</div>
        <h1 className="confirmation__title">Order Placed!</h1>
        <p className="confirmation__sub">
          Thank you for your order. We'll get it shipped to you shortly.
        </p>

        {order && (
          <div className="card order-card" style={{ width: '100%', maxWidth: 500, margin: '0 auto 24px' }}>
            <div className="order-card__row">
              <span>Order ID</span><span style={{ fontWeight: 700, color: 'var(--clr-accent)' }}>#{order.id}</span>
            </div>
            <div className="order-card__row">
              <span>Status</span>
              <span className="badge badge-success" style={{ textTransform: 'capitalize' }}>{order.status}</span>
            </div>
            <div className="order-card__row">
              <span>Ship to</span><span>{order.shipping_name}, {order.shipping_city}</span>
            </div>
            <div className="order-card__row">
              <span>Total</span>
              <span style={{ fontWeight: 700, color: 'var(--clr-primary)' }}>${parseFloat(order.total_amount).toFixed(2)}</span>
            </div>

            {/* Items */}
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: '.8rem', fontWeight: 700, color: 'var(--clr-muted)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 12 }}>Items</div>
              {order.items?.map((item) => (
                <div key={item.id} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10 }}>
                  <img src={item.image_url || FALLBACK} alt={item.name}
                    style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 6 }}
                    onError={(e) => { e.target.src = FALLBACK; }}
                  />
                  <div style={{ flex: 1, fontSize: '.85rem', textAlign: 'left' }}>
                    <div style={{ fontWeight: 600 }}>{item.name}</div>
                    <div style={{ color: 'var(--clr-muted)' }}>×{item.quantity} · ${parseFloat(item.price).toFixed(2)} each</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary btn-lg">Continue Shopping</Link>
          <Link to="/seller/products" className="btn btn-secondary btn-lg">My Products</Link>
        </div>
      </div>
    </div>
  );
}
