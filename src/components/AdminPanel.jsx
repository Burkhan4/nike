import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { Navigate } from 'react-router-dom';
import AddProductForm from './AddProductForm';
import AdminOrdersTab from './AdminOrdersTab';
import AdminReviewsTab from './AdminReviewsTab';
import AdminAnalyticsTab from './AdminAnalyticsTab';
import productService from '../service/product.service';
import orderService from '../service/order.service';

const AdminPanel = () => {
  const { user, token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('Products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [isLoadingOrders, setIsLoadingOrders] = useState(true);

  const tabs = ['Products', 'Orders', 'Reviews', 'Analytics'];

  const handleLogout = () => {
    dispatch(logout());
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoadingProducts(true);
      const data = await productService.getProduct();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch products:', error);
      setProducts([]);
    } finally {
      setIsLoadingProducts(false);
    }
  };

  const fetchOrders = async () => {
    try {
      setIsLoadingOrders(true);
      const data = await orderService.getOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      setOrders([]);
    } finally {
      setIsLoadingOrders(false);
    }
  };

  if (!token) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-600">Welcome, {user?.username}!</p>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-full border ${activeTab === tab ? 'bg-black text-white border-black' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Products' && (
        <div className="space-y-6">
          <AddProductForm onProductAdded={fetchProducts} />

          <div className="bg-white p-6 rounded shadow-md">
            <h2 className="text-2xl mb-4">Product Catalog</h2>
            {isLoadingProducts ? (
              <p className="text-gray-500">Loading products...</p>
            ) : products.length === 0 ? (
              <p className="text-gray-500">No products available.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="py-3 px-2 text-sm font-medium text-gray-600">Name</th>
                      <th className="py-3 px-2 text-sm font-medium text-gray-600">Category</th>
                      <th className="py-3 px-2 text-sm font-medium text-gray-600">Price</th>
                      <th className="py-3 px-2 text-sm font-medium text-gray-600">Stock</th>
                      <th className="py-3 px-2 text-sm font-medium text-gray-600">Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id || product._id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-2 text-sm text-gray-700">{product.name}</td>
                        <td className="py-3 px-2 text-sm text-gray-700">{product.category}</td>
                        <td className="py-3 px-2 text-sm text-gray-700">₹ {(product.price * 80).toFixed(0)}</td>
                        <td className="py-3 px-2 text-sm text-gray-700">{product.stock}</td>
                        <td className="py-3 px-2 text-sm text-gray-700">{product.rating || 'N/A'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'Orders' && (
        <div className="space-y-6">
          <AdminOrdersTab orders={orders} />
        </div>
      )}

      {activeTab === 'Reviews' && (
        <div className="space-y-6">
          {isLoadingProducts ? (
            <p className="text-gray-500">Loading reviews...</p>
          ) : (
            <AdminReviewsTab products={products} />
          )}
        </div>
      )}

      {activeTab === 'Analytics' && (
        <div className="space-y-6">
          {(isLoadingProducts || isLoadingOrders) ? (
            <p className="text-gray-500">Loading analytics...</p>
          ) : (
            <AdminAnalyticsTab products={products} orders={orders} />
          )}
        </div>
      )}
    </div>
  );
};

export default AdminPanel;