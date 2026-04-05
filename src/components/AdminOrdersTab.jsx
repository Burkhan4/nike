const AdminOrdersTab = ({ orders }) => {
  return (
    <div className="bg-white p-6 rounded shadow-md">
      <h2 className="text-2xl mb-4">Orders</h2>
      {orders.length === 0 ? (
        <p className="text-gray-500">No orders found yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b">
                <th className="py-3 px-2 text-sm font-medium text-gray-600">Order ID</th>
                <th className="py-3 px-2 text-sm font-medium text-gray-600">Items</th>
                <th className="py-3 px-2 text-sm font-medium text-gray-600">Total</th>
                <th className="py-3 px-2 text-sm font-medium text-gray-600">Status</th>
                <th className="py-3 px-2 text-sm font-medium text-gray-600">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id || order._id || `${order.date}-${order.items?.length}` } className="border-b hover:bg-gray-50">
                  <td className="py-3 px-2 text-sm text-gray-700">{order.id || order._id || 'N/A'}</td>
                  <td className="py-3 px-2 text-sm text-gray-700">{order.items?.length || 0}</td>
                  <td className="py-3 px-2 text-sm text-gray-700">₹ {(order.total || 0).toFixed ? (order.total * 80).toFixed(0) : order.total || '0'}</td>
                  <td className="py-3 px-2 text-sm text-gray-700">{order.status || 'Pending'}</td>
                  <td className="py-3 px-2 text-sm text-gray-700">{order.date || order.createdAt || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminOrdersTab;
