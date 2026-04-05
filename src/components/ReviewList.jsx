const ReviewList = ({ reviews = [] }) => {
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <span key={i} className="text-yellow-400">
          {i < rating ? '★' : '☆'}
        </span>
      );
    }
    return stars;
  };

  if (reviews.length === 0) {
    return (
      <div className="bg-gray-50 p-6 rounded-lg text-center">
        <p className="text-gray-500">No reviews yet. Be the first to review this product!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review, index) => (
        <div key={review.id || index} className="bg-white border border-gray-200 p-4 rounded-lg">
          <div className="flex items-start justify-between mb-2">
            <div className="flex gap-1">
              {renderStars(review.rating)}
            </div>
            <span className="text-sm text-gray-500">
              {new Date(review.createdAt).toLocaleDateString()}
            </span>
          </div>
          <p className="text-sm text-gray-700">{review.comment}</p>
          {review.username && (
            <p className="text-xs text-gray-500 mt-2">By {review.username}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default ReviewList;
