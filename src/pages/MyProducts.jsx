import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { getMyProducts } from '../api/products';

const FALLBACK = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600';

export default function MyProducts() {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    getMyProducts()
      .then(({ data }) => setProducts(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container section">
      <div className="seller-layout">
        {/* Sidebar */}
        <div className="card seller-sidebar">
          <div className="seller-sidebar__title">Seller Hub</div>
          <NavLink to="/seller/add"      className={({ isActive }) => `seller-nav-link${isActive ? ' active' : ''}`}>+ Add Product</NavLink>
          <NavLink to="/seller/products" className={({ isActive }) => `seller-nav-link${isActive ? ' active' : ''}`}>📦 My Products</NavLink>
          <NavLink to="/"                className={({ isActive }) => `seller-nav-link${isActive ? ' active' : ''}`}>🛍️ Browse Store</NavLink>
        </div>

        {/* List */}
        <div>
          <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 className="page-title">My Products</h1>
              <p className="page-subtitle">{products.length} product{products.length !== 1 ? 's' : ''} listed</p>
            </div>
            <Link to="/seller/add" className="btn btn-primary">+ Add New</Link>
          </div>

          {loading ? (
            <div className="spinner-wrapper"><div className="spinner" /></div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <div className="icon">📦</div>
              <h3>No products yet</h3>
              <p>Add your first product to start selling.</p>
              <Link to="/seller/add" className="btn btn-primary mt-16">Add Product</Link>
            </div>
          ) : (
            <div className="card">
              {products.map((p) => (
                <div className="seller-product-row" key={p.id} id={`my-product-${p.id}`}>
                  <img
                    className="seller-product-row__img"
                    src={p.images?.[0] || FALLBACK}
                    alt={p.name}
                    onError={(e) => { e.target.src = FALLBACK; }}
                  />
                  <div className="seller-product-row__info">
                    <div className="seller-product-row__name">{p.name}</div>
                    <div className="seller-product-row__meta">
                      {p.category && <span>{p.category} · </span>}
                      Stock: {p.stock} units
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span className="seller-product-row__price">${parseFloat(p.price).toFixed(2)}</span>
                    {p.stock === 0
                      ? <span className="badge badge-danger">Out of Stock</span>
                      : <span className="badge badge-success">Active</span>
                    }
                    <Link to={`/products/${p.id}`} className="btn btn-ghost btn-sm">View</Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
