import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useProducts, Product } from '../hooks/useProducts';
import { Edit, Search, Package, Tag, TrendingUp, DollarSign, X, Save, Check, AlertTriangle } from 'lucide-react';

export default function UpdateProduct() {
  const navigate = useNavigate();
  const { getProduct, updateProduct } = useProducts();
  const [searchId, setSearchId] = useState('');
  const [product, setProduct] = useState<Product | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [formData, setFormData] = useState({ quantity: '', price: '' });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = getProduct(searchId);
    if (found) {
      setProduct(found);
      setFormData({ quantity: found.quantity.toString(), price: found.price.toString() });
      setNotFound(false);
    } else {
      setProduct(null);
      setNotFound(true);
    }
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (product) {
      updateProduct(product.id, {
        quantity: parseInt(formData.quantity),
        price: parseFloat(formData.price),
      });
      setShowSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 1500);
    }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 slide-in">
      <div className="md:flex md:items-center md:justify-between glass-effect rounded-2xl p-6 mb-6 shadow-xl">
        <div className="min-w-0 flex-1">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent flex items-center">
            <Edit className="w-8 h-8 mr-3 mb-1" />
            Update Product
          </h2>
        </div>
      </div>

      {showSuccess && (
        <div className="mt-4 rounded-xl glass-effect-light border-2 border-green-500/50 p-6 shadow-xl shadow-green-500/20 slide-in">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Check className="h-8 w-8 text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-lg font-bold text-green-300 flex items-center">
                <Check className="w-5 h-5 mr-2" />
                Product updated successfully! Redirecting...
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-8 glass-effect shadow-2xl ring-2 ring-green-500/30 sm:rounded-2xl md:col-span-2">
        <div className="px-4 py-6 sm:p-8">
          <form onSubmit={handleSearch} className="mb-8">
            <label htmlFor="searchId" className="block text-sm font-bold leading-6 text-green-400 flex items-center">
              <Search className="w-4 h-4 mr-2" />
              Search by Product ID
            </label>
            <div className="mt-2 flex gap-4">
              <input
                type="text"
                id="searchId"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="block w-full max-w-md rounded-xl glass-effect-light border-2 border-green-500/30 text-white placeholder-gray-500 shadow-lg focus:border-green-500 focus:ring-2 focus:ring-green-500/50 sm:text-sm py-3 px-4 transition-all duration-300"
                placeholder="Enter Product ID (e.g., P001)"
              />
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-green-600 to-green-700 px-6 py-3 text-sm font-bold text-white shadow-xl hover:from-green-500 hover:to-green-600 transition-all duration-300 transform hover:scale-105 shadow-green-500/50 flex items-center space-x-2"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </div>
            {notFound && (
              <p className="mt-3 text-sm text-green-400 font-semibold glass-effect-light rounded-lg p-3 inline-block flex items-center">
                <AlertTriangle className="w-4 h-4 mr-1" />
                Product not found. Please check the ID and try again.
              </p>
            )}
          </form>

          {product && (
            <div className="border-t border-green-500/20 pt-8 slide-in">
              <h3 className="text-xl font-bold text-green-400 mb-6 flex items-center">
                <Edit className="w-5 h-5 mr-2" />
                Edit Product Details
              </h3>

              <div className="mb-8 glass-effect-light rounded-2xl p-6 shadow-xl border-2 border-green-500/30">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-400 font-semibold flex items-center">
                      <Package className="w-4 h-4 mr-2" />
                      Product ID
                    </p>
                    <p className="mt-2 text-lg font-bold text-white">{product.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-semibold flex items-center">
                      <Edit className="w-4 h-4 mr-2" />
                      Name
                    </p>
                    <p className="mt-2 text-lg font-bold text-white">{product.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-semibold flex items-center">
                      <Tag className="w-4 h-4 mr-2" />
                      Category
                    </p>
                    <p className="mt-2">
                      <span className="px-4 py-2 rounded-full bg-red-500/20 text-red-300 border border-red-500/30 font-bold">
                        {product.category}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleUpdate} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quantity" className="block text-sm font-bold leading-6 text-green-400 flex items-center">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Quantity
                    </label>
                    <div className="mt-2">
                      <input
                        type="number"
                        id="quantity"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        className="block w-full rounded-xl glass-effect-light border-2 border-green-500/30 text-white placeholder-gray-500 shadow-lg focus:border-green-500 focus:ring-2 focus:ring-green-500/50 sm:text-sm py-3 px-4 transition-all duration-300"
                        min="0"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="price" className="block text-sm font-bold leading-6 text-green-400 flex items-center">
                      <DollarSign className="w-4 h-4 mr-2" />
                      Price ($)
                    </label>
                    <div className="mt-2">
                      <input
                        type="number"
                        id="price"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        step="0.01"
                        className="block w-full rounded-xl glass-effect-light border-2 border-green-500/30 text-white placeholder-gray-500 shadow-lg focus:border-green-500 focus:ring-2 focus:ring-green-500/50 sm:text-sm py-3 px-4 transition-all duration-300"
                        min="0.01"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-x-6 border-t border-green-500/20 pt-6">
                  <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="px-6 py-3 rounded-xl text-sm font-bold leading-6 text-gray-300 border-2 border-gray-600 hover:border-gray-400 hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
                  >
                    <X className="w-4 h-4" />
                    <span>Cancel</span>
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-gradient-to-r from-green-600 to-green-700 px-6 py-3 text-sm font-bold text-white shadow-xl hover:from-green-500 hover:to-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 transition-all duration-300 transform hover:scale-105 shadow-green-500/50 hover:shadow-green-500/70 flex items-center space-x-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>Update Product</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
