import { useState } from 'react';
import reviewService from '../service/review.service';

const ReviewForm = ({ productId, onReviewAdded }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!comment.trim()) {
      setError('Please enter a comment');
      return;
    }

    try {
      setIsLoading(true);
      setError('');
      setSuccess('');
      
      await reviewService.createReview(productId, {
        rating: parseInt(rating),
        comment: comment.trim(),
      });
      
      setSuccess('Review submitted successfully!');
      setRating(5);
      setComment('');
      
      // Trigger parent to refresh reviews
      if (onReviewAdded) {
        onReviewAdded();
      }
    } catch (err) {
      setError('Failed to submit review. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg mt-8 mb-8">
      <h3 className="text-lg font-semibold mb-4">Leave a Review</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Rating</label>
          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          >
            <option value="5">★★★★★ - Excellent (5)</option>
            <option value="4">★★★★☆ - Good (4)</option>
            <option value="3">★★★☆☆ - Average (3)</option>
            <option value="2">★★☆☆☆ - Poor (2)</option>
            <option value="1">★☆☆☆☆ - Very Poor (1)</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Comment</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your thoughts about this product..."
            rows="4"
            className="w-full p-2 border border-gray-300 rounded"
            maxLength="500"
          />
          <p className="text-xs text-gray-500 mt-1">{comment.length}/500 characters</p>
        </div>

        {error && (
          <div className="text-red-600 text-sm mb-4">{error}</div>
        )}

        {success && (
          <div className="text-green-600 text-sm mb-4">{success}</div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition disabled:bg-gray-400"
        >
          {isLoading ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;
