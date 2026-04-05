import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import productService from '../service/product.service';
import reviewService from '../service/review.service';
import ReviewForm from '../components/ReviewForm';
import ReviewList from '../components/ReviewList';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [isLoadingProduct, setIsLoadingProduct] = useState(true);
  const [isLoadingReviews, setIsLoadingReviews] = useState(true);
  const [averageRating, setAverageRating] = useState(0);

  useEffect(() => {
    fetchProduct();
    fetchReviews();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setIsLoadingProduct(true);
      const data = await productService.getProductById(id);
      setProduct(data);
    } catch (error) {
      console.error('Failed to fetch product:', error);
    } finally {
      setIsLoadingProduct(false);
    }
  };

  const fetchReviews = async () => {
    try {
      setIsLoadingReviews(true);
      const data = await reviewService.getReviews(id);
      setReviews(Array.isArray(data) ? data : []);
      
      // Calculate average rating
      if (Array.isArray(data) && data.length > 0) {
        const sum = data.reduce((acc, review) => acc + (review.rating || 0), 0);
        setAverageRating((sum / data.length).toFixed(1));
      }
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
    } finally {
      setIsLoadingReviews(false);
    }
  };

  const handleReviewAdded = () => {
    // Refresh reviews after new review is added
    fetchReviews();
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return '/img/cart1.png';
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:5000${imagePath}`;
  };

  const formatPrice = (price) => {
    return `₹ ${(price * 80).toFixed(0)}`;
  };

  if (isLoadingProduct) {
    return (
      <section className="container mx-auto py-20">
        <p className="text-center">Loading product...</p>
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

  return (
    <section className="container mx-auto py-10">
      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="text-gray-600 hover:text-black mb-8 flex items-center gap-2"
      >
        ← Back to Products
      </button>

      {/* Product Details */}
      <div className="grid grid-cols-2 gap-8 mb-12">
        {/* Product Image */}
        <div>
          <img
            src={getImageUrl(product.image)}
            alt={product.name}
            className="w-full h-96 object-cover rounded-lg"
          />
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          
          {/* Rating */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className={star <= Math.round(averageRating) ? 'text-yellow-400' : 'text-gray-300'}>
                  ★
                </span>
              ))}
            </div>
            <span className="text-gray-600">
              {reviews.length > 0 ? `${averageRating} (${reviews.length} reviews)` : 'No reviews yet'}
            </span>
          </div>

          <p className="text-gray-600 mb-4">{product.category}</p>
          
          <p className="text-3xl font-bold mb-4">{formatPrice(product.price)}</p>

          {/* Description */}
          <p className="text-gray-700 mb-6">
            {product.description || 'No description available'}
          </p>

          {/* Stock Info */}
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700">
              Stock: <span className={product.stock > 0 ? 'text-green-600' : 'text-red-600'}>
                {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
              </span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              disabled={product.stock === 0}
              onClick={() => navigate(`/checkout/${id}`)}
              className="flex-1 px-6 py-3 rounded-full bg-black text-white hover:bg-gray-800 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      <hr className="my-12" />

      {/* Reviews Section */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        
        {/* Review Form */}
        <ReviewForm productId={id} onReviewAdded={handleReviewAdded} />

        {/* Review List */}
        <h3 className="text-lg font-semibold mb-4">All Reviews</h3>
        {isLoadingReviews ? (
          <p className="text-center text-gray-500">Loading reviews...</p>
        ) : (
          <ReviewList reviews={reviews} />
        )}
      </div>
    </section>
  );
};

export default ProductDetailPage;