import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, getCategories } from '../api/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products,   setProducts]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [search,     setSearch]     = useState('');
  const [category,   setCategory]   = useState('');
  const [page,       setPage]       = useState(1);
  const [meta,       setMeta]       = useState({ total: 0, pages: 1 });

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page };
      if (search)   params.search   = search;
      if (category) params.category = category;
      const { data } = await getProducts(params);
      setProducts(data.products);
      setMeta({ total: data.total, pages: data.pages });
    } catch { /* silently handle */ }
    finally { setLoading(false); }
  }, [search, category, page]);

  useEffect(() => {
    getCategories().then(({ data }) => setCategories(data)).catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => fetchProducts(), 300);
    return () => clearTimeout(timer);
  }, [fetchProducts]);

  const handleSearch = (e) => { setSearch(e.target.value); setPage(1); };
  const handleCategory = (cat) => { setCategory(cat === category ? '' : cat); setPage(1); };

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero__content">
            <div className="hero__tag">🚀 New Arrivals Every Day</div>
            <h1 className="hero__title">Everything You Need,<br />Delivered Fast</h1>
            <p className="hero__sub">Millions of products from trusted sellers. Best prices guaranteed.</p>
            <div className="hero__actions">
              <Link to="/seller/add" className="btn btn-primary btn-lg">Start Selling</Link>
              <a href="#products" className="btn btn-ghost btn-lg">Browse Products</a>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <div className="container section" id="products">
        {/* Search bar */}
        <div className="form-group" style={{ marginBottom: '20px' }}>
          <input
            id="search-input"
            className="form-input"
            placeholder="🔍  Search products…"
            value={search}
            onChange={handleSearch}
          />
        </div>

        {/* Category chips */}
        <div className="filters">
          <button
            className={`filter-chip${category === '' ? ' active' : ''}`}
            onClick={() => handleCategory('')}
          >All</button>
          {categories.map((c) => (
            <button
              key={c.id}
              className={`filter-chip${category === c.name ? ' active' : ''}`}
              onClick={() => handleCategory(c.name)}
            >{c.name}</button>
          ))}
        </div>

        {/* Section header */}
        <div className="section-header">
          <h2 className="section-title">
            {search ? `Results for "${search}"` : category || 'All Products'}
          </h2>
          <span className="text-muted text-sm">{meta.total} products</span>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="spinner-wrapper"><div className="spinner" /></div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="icon">🔍</div>
            <h3>No products found</h3>
            <p>Try a different search or category.</p>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}

        {/* Pagination */}
        {meta.pages > 1 && (
          <div className="pagination">
            <button className="page-btn" onClick={() => setPage(p => p - 1)} disabled={page === 1}>‹</button>
            {Array.from({ length: meta.pages }, (_, i) => i + 1).map((p) => (
              <button key={p} className={`page-btn${p === page ? ' active' : ''}`} onClick={() => setPage(p)}>{p}</button>
            ))}
            <button className="page-btn" onClick={() => setPage(p => p + 1)} disabled={page === meta.pages}>›</button>
          </div>
        )}
      </div>
    </>
  );
}
