import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import Navbar from '../components/Navbar';
import ProtectedRoute from '../components/ProtectedRoute';

import Home         from '../pages/Home';
import ProductDetail from '../pages/ProductDetail';
import Cart         from '../pages/Cart';
import Checkout     from '../pages/Checkout';
import Confirmation from '../pages/Confirmation';
import Login        from '../pages/Login';
import Signup       from '../pages/Signup';
import AddProduct   from '../pages/AddProduct';
import MyProducts   from '../pages/MyProducts';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Navbar />
          <div className="page-wrapper">
            <Routes>
              <Route path="/"                  element={<Home />} />
              <Route path="/products/:id"      element={<ProductDetail />} />
              <Route path="/login"             element={<Login />} />
              <Route path="/signup"            element={<Signup />} />

              {/* Protected */}
              <Route element={<ProtectedRoute />}>
                <Route path="/cart"            element={<Cart />} />
                <Route path="/checkout"        element={<Checkout />} />
                <Route path="/orders/:id"      element={<Confirmation />} />
                <Route path="/seller/add"      element={<AddProduct />} />
                <Route path="/seller/products" element={<MyProducts />} />
              </Route>
            </Routes>
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
