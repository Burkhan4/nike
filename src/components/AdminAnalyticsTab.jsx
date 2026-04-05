const AdminAnalyticsTab = ({ products, orders }) => {
  const categoryCounts = products.reduce((acc, product) => {
    const category = product.category || 'Unknown';
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});

  const totalProducts = products.length;
  const averagePrice = totalProducts > 0 ? products.reduce((sum, product) => sum + (product.price || 0), 0) / totalProducts : 0;

  const orderCountsByMonth = orders.reduce((acc, order) => {
    const date = order.date ? new Date(order.date) : new Date();
    const month = date.toLocaleString('default', { month: 'short' });
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {});

  const salesByProduct = products.map((product) => {
    const sold = orders.reduce((sum, order) => {
      const item = order.items?.find((item) => item.productId === product.id);
      return sum + (item?.quantity || 0);
    }, 0);
    return { name: product.name, sold };
  }).sort((a, b) => b.sold - a.sold);

  const maxSales = Math.max(...salesByProduct.map((item) => item.sold), 1);
  const maxCategoryCount = Math.max(...Object.values(categoryCounts), 1);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-white p-6 rounded shadow-md">
          <h2 className="text-xl font-semibold mb-4">Products by Category</h2>
          <div className="space-y-3">
            {Object.entries(categoryCounts).map(([category, count]) => (
              <div key={category}>
                <div className="flex justify-between text-sm text-gray-700 mb-1">
                  <span>{category}</span>
                  <span>{count}</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${(count / maxCategoryCount) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded shadow-md">
          <h2 className="text-xl font-semibold mb-4">Average Price</h2>
          <div className="text-4xl font-bold text-black">₹ {averagePrice.toFixed(0)}</div>
          <p className="text-sm text-gray-500 mt-2">Average price of all products</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-white p-6 rounded shadow-md">
          <h2 className="text-xl font-semibold mb-4">Order Count by Month</h2>
          <div className="space-y-3">
            {Object.entries(orderCountsByMonth).map(([month, count]) => (
              <div key={month}>
                <div className="flex justify-between text-sm text-gray-700 mb-1">
                  <span>{month}</span>
                  <span>{count}</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-600 rounded-full" style={{ width: `${Math.min((count / (Math.max(...Object.values(orderCountsByMonth), 1)))*100, 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded shadow-md">
          <h2 className="text-xl font-semibold mb-4">Top Selling Products</h2>
          <div className="space-y-3">
            {salesByProduct.slice(0, 5).map((product) => (
              <div key={product.name}>
                <div className="flex justify-between text-sm text-gray-700 mb-1">
                  <span>{product.name}</span>
                  <span>{product.sold}</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-600 rounded-full" style={{ width: `${(product.sold / maxSales) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalyticsTab;
