import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { getCategories, createProduct } from '../api/products';
import toast from 'react-hot-toast';

const INIT = { name: '', description: '', price: '', stock: '', category_id: '', images: '' };

export default function AddProduct() {
  const [form,       setForm]       = useState(INIT);
  const [categories, setCategories] = useState([]);
  const [loading,    setLoading]    = useState(false);

  useEffect(() => {
    getCategories().then(({ data }) => setCategories(data)).catch(() => {});
  }, []);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = {
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock, 10),
        category_id: form.category_id || null,
        images: form.images ? form.images.split(',').map(s => s.trim()).filter(Boolean) : [],
      };
      await createProduct(payload);
      toast.success('Product listed! 🎉');
      setForm(INIT);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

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

        {/* Form */}
        <div className="card" style={{ padding: '32px' }}>
          <div className="page-header">
            <h1 className="page-title">List a New Product</h1>
            <p className="page-subtitle">Fill in the details — your product will be visible to all buyers.</p>
          </div>

          <form id="add-product-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="form-group">
              <label className="form-label">Product Name *</label>
              <input id="product-name" className="form-input" name="name" value={form.name}
                onChange={handleChange} placeholder="e.g. Wireless Headphones Pro" required />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea id="product-desc" className="form-textarea" name="description" value={form.description}
                onChange={handleChange} placeholder="Describe your product in detail…" />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Price (USD) *</label>
                <input id="product-price" className="form-input" type="number" name="price" value={form.price}
                  onChange={handleChange} placeholder="29.99" min="0" step="0.01" required />
              </div>
              <div className="form-group">
                <label className="form-label">Stock *</label>
                <input id="product-stock" className="form-input" type="number" name="stock" value={form.stock}
                  onChange={handleChange} placeholder="100" min="0" required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select id="product-category" className="form-select" name="category_id" value={form.category_id} onChange={handleChange}>
                <option value="">— Select category —</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Image URLs (comma-separated)</label>
              <input id="product-images" className="form-input" name="images" value={form.images}
                onChange={handleChange}
                placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg" />
              <span className="text-muted text-sm mt-8">Use Unsplash or any public image URL</span>
            </div>

            <button
              id="submit-product-btn"
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
            >
              {loading ? 'Listing…' : '🚀 List Product'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
