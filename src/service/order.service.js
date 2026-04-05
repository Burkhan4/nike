import axiosInstance from "../assets/config/axios.config";

class OrderService {
  api = axiosInstance;

  async getOrders() {
    try {
      const res = await this.api.get('/orders');
      return res.data?.data || res.data || [];
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      return [];
    }
  }

  async createOrder(orderData) {
    try {
      const payload = {
        items: orderData.items,
        address: orderData.address,
        date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
      };
      const res = await this.api.post('/orders', payload);
      return res.data?.data || res.data;
    } catch (error) {
      console.error('Failed to create order:', error);
      throw error;
    }
  }
}

export default new OrderService();
