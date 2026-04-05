import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import productService from '../service/product.service';
import orderService from '../service/order.service';

const CheckoutPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setIsLoading(true);
      const data = await productService.getProductById(id);
      setProduct(data);
    } catch (error) {
      console.error('Failed to fetch product:', error);
      setError('Failed to load product details');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!address.trim()) {
      setError('Please enter a shipping address');
      return;
    }

    if (quantity < 1) {
      setError('Please select a valid quantity');
      return;
    }

    try {
      setIsSubmitting(true);
      setError('');

      const orderData = {
        items: [{ productId: parseInt(id), quantity }],
        address: address.trim(),
      };

      await orderService.createOrder(orderData);
      setSuccess(true);

      // Redirect to home after 3 seconds
      setTimeout(() => {
        navigate('/');
      }, 3000);

    } catch (err) {
      setError('Failed to place order. Please try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return '/img/cart1.png';
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:5000${imagePath}`;
  };

  const formatPrice = (price) => {
    return `₹ ${(price * 80).toFixed(0)}`;
  };

  const calculateTotal = () => {
    if (!product) return 0;
    return product.price * quantity * 80; // Convert to INR
  };

  if (isLoading) {
    return (
      <section className="container mx-auto py-20">
        <p className="text-center">Loading checkout...</p>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="container mx-auto py-20 text-center">
        <p className="mb-4">Product not found</p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2 rounded-full bg-black text-white hover:bg-gray-800 transition"
        >
          Back to Home
        </button>
      </section>
    );
  }

  if (success) {
    return (
      <section className="container mx-auto py-20 text-center">
        <div className="max-w-md mx-auto bg-green-50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-green-800 mb-4">Order Placed Successfully!</h2>
          <p className="text-green-700 mb-4">
            Your order has been submitted and will be processed soon.
          </p>
          <p className="text-sm text-gray-600">
            Redirecting to home page in a few seconds...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="container mx-auto py-10">
      {/* Back Button */}
      <button
        onClick={() => navigate(`/products/${id}`)}
        className="text-gray-600 hover:text-black mb-8 flex items-center gap-2"
      >
        ← Back to Product
      </button>

      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-2 gap-8">
        {/* Order Summary */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          <div className="flex gap-4 mb-4">
            <img
              src={getImageUrl(product.image)}
              alt={product.name}
              className="w-20 h-20 object-cover rounded"
            />
            <div>
              <h3 className="font-medium">{product.name}</h3>
              <p className="text-gray-600">{product.category}</p>
              <p className="text-lg font-bold">{formatPrice(product.price)}</p>
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between mb-2">
              <span>Price:</span>
              <span>{formatPrice(product.price)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span>Quantity:</span>
              <span>{quantity}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total:</span>
              <span>{formatPrice(product.price * quantity)}</span>
            </div>
          </div>
        </div>

        {/* Checkout Form */}
        <div className="bg-white border border-gray-200 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>

          <form onSubmit={handleSubmit}>
            {/* Quantity */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Quantity</label>
              <select
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                className="w-full p-2 border border-gray-300 rounded"
                disabled={product.stock === 0}
              >
                {Array.from({ length: Math.min(product.stock, 10) }, (_, i) => i + 1).map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">
                {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
              </p>
            </div>

            {/* Address */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Shipping Address</label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your full shipping address..."
                rows="4"
                className="w-full p-2 border border-gray-300 rounded"
                required
              />
            </div>

            {error && (
              <div className="text-red-600 text-sm mb-4">{error}</div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || product.stock === 0}
              className="w-full px-6 py-3 rounded-full bg-black text-white hover:bg-gray-800 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Placing Order...' : `Place Order - ${formatPrice(product.price * quantity)}`}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CheckoutPage;
