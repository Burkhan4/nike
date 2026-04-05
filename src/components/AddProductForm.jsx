import { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createProduct } from '../store/slices/productSlice';

const AddProductForm = ({ onProductAdded }) => {
  const fileInputRef = useRef(null);
  const [productData, setProductData] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    stock: '',
    rating: '',
    image: null,
  });
  const dispatch = useDispatch();
  const { isLoading, error } = useSelector((state) => state.products);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setProductData({ ...productData, image: files?.[0] || null });
    } else {
      setProductData({ ...productData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const resultAction = await dispatch(createProduct(productData));
      if (createProduct.fulfilled.match(resultAction)) {
        if (onProductAdded) {
          onProductAdded();
        }
      }
    } finally {
      setProductData({
        name: '',
        category: '',
        price: '',
        description: '',
        stock: '',
        rating: '',
        image: null,
      });
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow-md">
      <h2 className="text-2xl mb-4">Add New Product</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={productData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <input
            type="text"
            name="category"
            value={productData.category}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Price</label>
          <input
            type="number"
            name="price"
            value={productData.price}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            step="0.01"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            name="description"
            value={productData.description}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            rows="3"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Stock</label>
          <input
            type="number"
            name="stock"
            value={productData.stock}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Rating</label>
          <input
            type="number"
            name="rating"
            value={productData.rating}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            step="0.1"
            min="0"
            max="5"
            required
          />
        </div>
            <div>
          <label className="block text-sm font-medium mb-1">Product Image</label>
          <input
            type="file"
            name="image"
            ref={fileInputRef}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            accept="image/*"
            required
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600 disabled:opacity-50"
        >
          {isLoading ? 'Adding Product...' : 'Add Product'}
        </button>
      </form>
    </div>
  );
};

export default AddProductForm;