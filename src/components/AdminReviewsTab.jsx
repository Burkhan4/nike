import reviewService from '../service/review.service';

const AdminReviewsTab = ({ products }) => {
  const reviewMap = reviewService.getAllReviews();
  const totalReviews = Object.values(reviewMap).reduce((sum, reviews) => sum + reviews.length, 0);

  return (
    <div className="bg-white p-6 rounded shadow-md space-y-6">
      <div>
        <h2 className="text-2xl mb-2">Reviews</h2>
        <p className="text-gray-500">Total saved reviews: {totalReviews}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {products.map((product) => {
          const reviews = reviewMap[product.id] || [];
          const avgRating = reviews.length > 0 ? (reviews.reduce((sum, review) => sum + (review.rating || 0), 0) / reviews.length).toFixed(1) : product.rating || '—';

          return (
            <div key={product.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium">{product.name}</h3>
                <span className="text-sm text-gray-500">{reviews.length} reviews</span>
              </div>
              <div className="flex items-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className={star <= Math.round(avgRating) ? 'text-yellow-400' : 'text-gray-300'}>★</span>
                ))}
              </div>
              <p className="text-sm text-gray-600">Average rating: {avgRating}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">Latest Reviews</h3>
        {totalReviews === 0 ? (
          <p className="text-gray-500">No reviews submitted yet.</p>
        ) : (
          <div className="space-y-3">
            {Object.entries(reviewMap).flatMap(([productId, reviews]) =>
              reviews.map((review) => (
                <div key={`${productId}-${review.id}`} className="border border-gray-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} className={star <= review.rating ? 'text-yellow-400' : 'text-gray-300'}>★</span>
                    ))}
                  </div>
                  <p className="text-sm text-gray-700">{review.comment}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Product ID: {productId} · {new Date(review.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminReviewsTab;
