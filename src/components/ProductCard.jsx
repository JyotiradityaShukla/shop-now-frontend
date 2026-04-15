import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const FALLBACK = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();

  const image = product.images?.[0] || FALLBACK;

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    if (!isAuthenticated) { navigate('/login'); return; }
    try {
      await addItem(product.id, 1);
      toast.success('Added to cart!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  return (
    <div className="product-card" onClick={() => navigate(`/products/${product.id}`)} id={`product-card-${product.id}`}>
      <img
        className="product-card__img"
        src={image}
        alt={product.name}
        onError={(e) => { e.target.src = FALLBACK; }}
      />
      <div className="product-card__body">
        {product.category && (
          <div className="product-card__category">{product.category}</div>
        )}
        <div className="product-card__name">{product.name}</div>
        <div className="product-card__price">${parseFloat(product.price).toFixed(2)}</div>
      </div>
      <div className="product-card__footer">
        <button
          id={`add-to-cart-${product.id}`}
          className="btn btn-primary btn-sm w-full"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
