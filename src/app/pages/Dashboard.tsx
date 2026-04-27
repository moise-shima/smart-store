import { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';
import RefundModal from '../components/RefundModal';
import ClearRevenueModal from '../components/ClearRevenueModal';
import { useNavigate } from 'react-router';
import { Package, Search, DollarSign, ShoppingCart, Edit, Trash2, PackageX, TrendingUp, RotateCcw, History } from 'lucide-react';

export default function Dashboard() {
  const { products, deleteProduct, sellProduct, getTotalRevenue, sales, refunds, clearRevenueData } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [sellQuantity, setSellQuantity] = useState<{ [key: string]: string }>({});
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [selectedSale, setSelectedSale] = useState<any>(null);
  const [showSalesHistory, setShowSalesHistory] = useState(false);
  const [showClearRevenueModal, setShowClearRevenueModal] = useState(false);
  const navigate = useNavigate();

  const filteredProducts = products.filter(product =>
    product.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = () => {
    if (deleteId) {
      deleteProduct(deleteId);
      setDeleteId(null);
    }
  };

  const handleSell = (productId: string) => {
    const quantity = parseInt(sellQuantity[productId] || '0');
    if (quantity > 0) {
      try {
        sellProduct(productId, quantity);
        setSellQuantity({ ...sellQuantity, [productId]: '' });
      } catch (error) {
        alert(error instanceof Error ? error.message : 'Failed to sell product');
      }
    }
  };

  const handleRefund = (sale: any) => {
    setSelectedSale(sale);
    setShowRefundModal(true);
  };

  const handleRefundComplete = () => {
    // Refresh component to show updated data
  };

  const handleClearRevenue = () => {
    clearRevenueData();
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 slide-in">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 sm:flex sm:items-center glass-effect rounded-2xl p-6 shadow-xl">
          <div className="sm:flex-auto">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
              <Package className="inline-block w-8 h-8 mr-3 mb-1" />
              Product Inventory
            </h1>
            <p className="mt-2 text-sm text-gray-300">
              A complete list of all products in your inventory including ID, name, category, quantity, and price.
            </p>
          </div>
        </div>
        <div className="glass-effect rounded-2xl p-6 shadow-xl">
          <div className="text-center">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
              <TrendingUp className="inline-block w-6 h-6 mr-2 mb-1" />
              Total Revenue
            </h2>
            <p className="mt-4 text-4xl font-bold text-green-400">
              <DollarSign className="inline-block w-8 h-8 mr-2 mb-1" />
              {getTotalRevenue().toFixed(2)}
            </p>
            <div className="mt-2 text-sm text-gray-400 space-y-1">
              <p>
                Sales: <span className="text-green-400 font-bold">
                  ${sales.reduce((total, sale) => total + sale.total, 0).toFixed(2)}
                </span>
              </p>
              {refunds.length > 0 && (
                <p>
                  Refunds: <span className="text-orange-400 font-bold">
                    -${refunds.reduce((total, refund) => total + refund.amount, 0).toFixed(2)}
                  </span>
                </p>
              )}
            </div>
            {(sales.length > 0 || refunds.length > 0) && (
              <button
                onClick={() => setShowClearRevenueModal(true)}
                className="mt-3 px-3 py-1 rounded-lg bg-red-600/20 text-red-400 border border-red-500/50 hover:bg-red-600 hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center space-x-1 mx-auto"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear Revenue</span>
              </button>
            )}
            <button
              onClick={() => setShowSalesHistory(!showSalesHistory)}
              className="mt-4 px-4 py-2 rounded-lg bg-green-600/20 text-green-400 border border-green-500/50 hover:bg-green-600 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/50 flex items-center space-x-2 mx-auto"
            >
              <History className="w-4 h-4" />
              <span>{showSalesHistory ? 'Hide' : 'Show'} Sales History</span>
            </button>
          </div>
        </div>
      </div>

      {showSalesHistory && (
        <div className="mt-6 mb-6 glass-effect rounded-2xl p-6 shadow-xl">
          <h3 className="text-xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent mb-4 flex items-center">
            <History className="w-6 h-6 mr-2 mb-1" />
            Sales & Refund History
          </h3>
          
          {sales.length === 0 && refunds.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No sales or refunds recorded yet.</p>
          ) : (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {/* Display Sales */}
              {sales.map((sale) => (
                <div key={sale.id} className="glass-effect-light rounded-lg p-4 border border-green-500/30">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-white">{sale.productName}</p>
                      <p className="text-sm text-gray-300">
                        Qty: {sale.quantity} × ${sale.unitPrice.toFixed(2)} = <span className="text-green-400 font-bold">${sale.total.toFixed(2)}</span>
                      </p>
                      <p className="text-xs text-gray-400">
                        {sale.timestamp.toLocaleString()} • ID: {sale.id}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRefund(sale)}
                      className="px-3 py-1 rounded-lg bg-green-600/20 text-green-400 border border-green-500/50 hover:bg-green-600 hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center space-x-1"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Refund</span>
                    </button>
                  </div>
                </div>
              ))}
              
              {/* Display Refunds */}
              {refunds.map((refund) => (
                <div key={refund.id} className="glass-effect-light rounded-lg p-4 border border-green-500/30">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-green-300">Refund: {refund.productName}</p>
                      <p className="text-sm text-gray-300">
                        Qty: {refund.quantity} × ${(refund.amount / refund.quantity).toFixed(2)} = <span className="text-green-400 font-bold">-${refund.amount.toFixed(2)}</span>
                      </p>
                      <p className="text-xs text-gray-400">
                        {refund.timestamp.toLocaleString()} • ID: {refund.id}
                      </p>
                      <p className="text-xs text-gray-400 italic">Reason: {refund.reason}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-6 mb-6">
        <div className="relative group">
          <input
            type="text"
            placeholder="Search by ID, name, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full rounded-xl glass-effect-light border-green-500/30 text-white placeholder-gray-400 shadow-lg focus:border-green-500 focus:ring-2 focus:ring-green-500/50 sm:text-sm pl-12 pr-6 py-4 border-2 transition-all duration-300 focus:shadow-green-500/30"
          />
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
            <Search className="h-6 w-6 text-green-400 group-focus-within:text-green-300 transition-colors" />
          </div>
        </div>
      </div>

      <div className="mt-4 flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <div className="overflow-hidden glass-effect shadow-2xl ring-1 ring-green-500/30 sm:rounded-2xl">
              <table className="min-w-full divide-y divide-green-500/20">
                <thead className="glass-effect-light">
                  <tr>
                    <th scope="col" className="py-4 pl-4 pr-3 text-left text-sm font-bold text-green-400 sm:pl-6">
                      <Package className="inline-block w-4 h-4 mr-2 mb-1" />
                      Product ID
                    </th>
                    <th scope="col" className="px-3 py-4 text-left text-sm font-bold text-green-400">
                      <Edit className="inline-block w-4 h-4 mr-2 mb-1" />
                      Name
                    </th>
                    <th scope="col" className="px-3 py-4 text-left text-sm font-bold text-green-400">
                      <Package className="inline-block w-4 h-4 mr-2 mb-1" />
                      Category
                    </th>
                    <th scope="col" className="px-3 py-4 text-left text-sm font-bold text-green-400">
                      <Package className="inline-block w-4 h-4 mr-2 mb-1" />
                      Quantity
                    </th>
                    <th scope="col" className="px-3 py-4 text-left text-sm font-bold text-green-400">
                      <DollarSign className="inline-block w-4 h-4 mr-2 mb-1" />
                      Price
                    </th>
                    <th scope="col" className="px-3 py-4 text-left text-sm font-bold text-green-400">
                      <ShoppingCart className="inline-block w-4 h-4 mr-2 mb-1" />
                      Sell
                    </th>
                    <th scope="col" className="relative py-4 pl-3 pr-4 sm:pr-6">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-green-500/10">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-3 py-12 text-center text-sm text-gray-400">
                        <div className="flex flex-col items-center">
                          <PackageX className="w-12 h-12 mb-2 text-gray-400" />
                          No products found. {searchQuery && 'Try a different search term.'}
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((product, index) => (
                      <tr
                        key={product.id}
                        className="hover:bg-green-500/10 transition-all duration-300 cursor-pointer hover-glow"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <td className="whitespace-nowrap py-5 pl-4 pr-3 text-sm font-bold text-white sm:pl-6">
                          {product.id}
                        </td>
                        <td className="whitespace-nowrap px-3 py-5 text-sm text-gray-300">{product.name}</td>
                        <td className="whitespace-nowrap px-3 py-5 text-sm text-gray-300">
                          <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-300 border border-green-500/30">
                            {product.category}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-5 text-sm text-gray-300 font-semibold">{product.quantity}</td>
                        <td className="whitespace-nowrap px-3 py-5 text-sm text-green-400 font-bold">
                          ${product.price.toFixed(2)}
                        </td>
                        <td className="whitespace-nowrap px-3 py-5 text-sm text-gray-300">
                          <div className="flex items-center space-x-2">
                            <input
                              type="number"
                              min="1"
                              max={product.quantity}
                              placeholder="Qty"
                              value={sellQuantity[product.id] || ''}
                              onChange={(e) => setSellQuantity({ ...sellQuantity, [product.id]: e.target.value })}
                              className="w-16 rounded-lg glass-effect-light border-green-500/30 text-white placeholder-gray-400 text-sm px-2 py-1 border text-center"
                            />
                            <button
                              onClick={() => handleSell(product.id)}
                              className="px-3 py-1 rounded-lg bg-green-600/20 text-green-400 border border-green-500/50 hover:bg-green-600 hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center space-x-1"
                            >
                              <ShoppingCart className="w-4 h-4" />
                              <span>Sell</span>
                            </button>
                          </div>
                        </td>
                        <td className="relative whitespace-nowrap py-5 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => navigate(`/update?id=${product.id}`)}
                              className="px-4 py-2 rounded-lg bg-green-600/20 text-green-400 border border-green-500/50 hover:bg-green-600 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/50 flex items-center space-x-2"
                            >
                              <Edit className="w-4 h-4" />
                              <span>Update</span>
                            </button>
                            <button
                              onClick={() => setDeleteId(product.id)}
                              className="px-4 py-2 rounded-lg bg-green-600/20 text-green-400 border border-green-500/50 hover:bg-green-600 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/50 flex items-center space-x-2"
                            >
                              <Trash2 className="w-4 h-4" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <DeleteConfirmationModal
        isOpen={deleteId !== null}
        productId={deleteId || ''}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />

      <RefundModal
        isOpen={showRefundModal}
        sale={selectedSale}
        onClose={() => setShowRefundModal(false)}
        onRefund={handleRefundComplete}
      />

      <ClearRevenueModal
        isOpen={showClearRevenueModal}
        onClose={() => setShowClearRevenueModal(false)}
        onConfirm={handleClearRevenue}
      />
    </div>
  );
}
