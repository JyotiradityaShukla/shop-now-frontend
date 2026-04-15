import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProductById } from '../api/products';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import ImageCarousel from '../components/ImageCarousel';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty]         = useState(1);
  const [adding, setAdding]   = useState(false);

  useEffect(() => {
    setLoading(true);
    getProductById(id)
      .then(({ data }) => setProduct(data))
      .catch(() => toast.error('Product not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = async () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    try {
      setAdding(true);
      await addItem(product.id, qty);
      toast.success('Added to cart!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally {
      setAdding(false);
    }
  };

  const handleBuyNow = async () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    try {
      setAdding(true);
      await addItem(product.id, qty);
      navigate('/checkout');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
      setAdding(false);
    }
  };

  if (loading) return <div className="spinner-wrapper"><div className="spinner" /></div>;
  if (!product) return (
    <div className="container section">
      <div className="empty-state"><div className="icon">😕</div><h3>Product not found</h3><Link to="/" className="btn btn-primary mt-16">Go Home</Link></div>
    </div>
  );

  const inStock = product.stock > 0;

  return (
    <div className="container section">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        {' › '}
        {product.category && <>{product.category} › </>}
        <span>{product.name}</span>
      </div>

      <div className="product-detail">
        {/* Left: Carousel */}
        <ImageCarousel images={product.images || []} />

        {/* Right: Info */}
        <div className="product-info">
          <h1 className="product-info__title">{product.name}</h1>

          <div className="product-info__meta">
            {product.category && <span className="badge badge-primary">{product.category}</span>}
            <span className={`stock-badge ${inStock ? 'in-stock' : 'out-stock'}`}>
              {inStock ? `${product.stock} in stock` : 'Out of Stock'}
            </span>
          </div>

          <div className="product-info__price">${parseFloat(product.price).toFixed(2)}</div>

          {product.description && (
            <p className="product-info__desc">{product.description}</p>
          )}

          {/* Specs table */}
          <div className="card" style={{ padding: '16px' }}>
            {[
              ['Category', product.category || '—'],
              ['Seller',   product.seller_name || '—'],
              ['Stock',    inStock ? `${product.stock} units` : 'Unavailable'],
            ].map(([k, v]) => (
              <div key={k} className="order-card__row">
                <span>{k}</span><span>{v}</span>
              </div>
            ))}
          </div>

          {/* Qty + Actions */}
          {inStock && (
            <>
              <div className="qty-control">
                <button className="qty-control__btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span className="qty-control__val">{qty}</span>
                <button className="qty-control__btn" onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
              </div>
              <div className="product-info__actions">
                <button id="add-to-cart-btn" className="btn btn-secondary btn-lg" onClick={handleAdd} disabled={adding}>
                  {adding ? 'Adding…' : '🛒 Add to Cart'}
                </button>
                <button id="buy-now-btn" className="btn btn-primary btn-lg" onClick={handleBuyNow} disabled={adding}>
                  ⚡ Buy Now
                </button>
              </div>
            </>
          )}

          <p className="product-info__seller">
            Sold by <span>{product.seller_name}</span> · <span>{product.seller_email}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
