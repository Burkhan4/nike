import axiosInstance from "../assets/config/axios.config";

class ReviewService {
  api = axiosInstance;
  STORAGE_KEY = "product_reviews";

  // Get reviews from localStorage
  async getReviews(productId) {
    try {
      const reviews = localStorage.getItem(this.STORAGE_KEY);
      const allReviews = reviews ? JSON.parse(reviews) : {};
      return allReviews[productId] || [];
    } catch (error) {
      console.error("Failed to fetch reviews:", error);
      return [];
    }
  }

  getAllReviews() {
    try {
      const reviews = localStorage.getItem(this.STORAGE_KEY);
      return reviews ? JSON.parse(reviews) : {};
    } catch (error) {
      console.error("Failed to read all reviews:", error);
      return {};
    }
  }

  // Save review to localStorage
  async createReview(productId, reviewData) {
    try {
      const reviews = localStorage.getItem(this.STORAGE_KEY);
      const allReviews = reviews ? JSON.parse(reviews) : {};
      
      if (!allReviews[productId]) {
        allReviews[productId] = [];
      }

      const newReview = {
        id: Date.now(),
        productId,
        rating: reviewData.rating,
        comment: reviewData.comment,
        username: "You",
        createdAt: new Date().toISOString(),
      };

      allReviews[productId].push(newReview);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(allReviews));
      
      return newReview;
    } catch (error) {
      console.error("Failed to create review:", error);
      throw error;
    }
  }
}

export default new ReviewService();
