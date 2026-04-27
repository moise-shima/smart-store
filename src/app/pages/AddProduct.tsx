import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useProducts } from '../hooks/useProducts';
import { Plus, Package, Edit, Tag, TrendingUp, DollarSign, X, Check, AlertTriangle } from 'lucide-react';

interface FormErrors {
  id?: string;
  name?: string;
  category?: string;
  quantity?: string;
  price?: string;
}

export default function AddProduct() {
  const navigate = useNavigate();
  const { products, addProduct } = useProducts();
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    category: '',
    quantity: '',
    price: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.id.trim()) {
      newErrors.id = 'Product ID is required';
    } else if (products.some(p => p.id === formData.id)) {
      newErrors.id = 'Product ID already exists';
    }

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }

    if (!formData.quantity || parseInt(formData.quantity) < 0) {
      newErrors.quantity = 'Quantity must be a positive number';
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Price must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      addProduct({
        id: formData.id,
        name: formData.name,
        category: formData.category,
        quantity: parseInt(formData.quantity),
        price: parseFloat(formData.price),
      });

      setShowSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 1500);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 slide-in">
      <div className="md:flex md:items-center md:justify-between glass-effect rounded-2xl p-6 mb-6 shadow-xl">
        <div className="min-w-0 flex-1">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent flex items-center">
            <Plus className="w-8 h-8 mr-3 mb-1" />
            Add New Product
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
                Product added successfully! Redirecting...
              </p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <div className="glass-effect shadow-2xl ring-2 ring-green-500/30 sm:rounded-2xl md:col-span-2">
          <div className="px-4 py-6 sm:p-8">
            <div className="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
              <div className="sm:col-span-3">
                <label htmlFor="id" className="block text-sm font-bold leading-6 text-green-400 flex items-center">
                  <Package className="w-4 h-4 mr-2" />
                  Product ID
                </label>
                <div className="mt-2">
                  <input
                    type="text"
                    name="id"
                    id="id"
                    value={formData.id}
                    onChange={handleChange}
                    className={`block w-full rounded-xl glass-effect-light border-2 py-3 text-white shadow-lg ring-1 ring-inset ${
                      errors.id ? 'border-green-500 ring-green-500' : 'border-green-500/30 ring-transparent'
                    } placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-green-500 focus:border-green-500 sm:text-sm sm:leading-6 px-4 transition-all duration-300`}
                    placeholder="e.g., P006"
                  />
                  {errors.id && (
                    <p className="mt-2 text-sm text-green-400 font-semibold flex items-center">
                      <AlertTriangle className="w-4 h-4 mr-1" />
                      {errors.id}
                    </p>
                  )}
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="name" className="block text-sm font-bold leading-6 text-green-400 flex items-center">
                  <Edit className="w-4 h-4 mr-2" />
                  Product Name
                </label>
                <div className="mt-2">
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`block w-full rounded-xl glass-effect-light border-2 py-3 text-white shadow-lg ring-1 ring-inset ${
                      errors.name ? 'border-green-500 ring-green-500' : 'border-green-500/30 ring-transparent'
                    } placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-green-500 focus:border-green-500 sm:text-sm sm:leading-6 px-4 transition-all duration-300`}
                    placeholder="e.g., Wireless Mouse"
                  />
                  {errors.name && (
                    <p className="mt-2 text-sm text-green-400 font-semibold flex items-center">
                      <AlertTriangle className="w-4 h-4 mr-1" />
                      {errors.name}
                    </p>
                  )}
                </div>
              </div>

              <div className="sm:col-span-4">
                <label htmlFor="category" className="block text-sm font-bold leading-6 text-green-400 flex items-center">
                  <Tag className="w-4 h-4 mr-2" />
                  Category
                </label>
                <div className="mt-2">
                  <input
                    type="text"
                    name="category"
                    id="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={`block w-full rounded-xl glass-effect-light border-2 py-3 text-white shadow-lg ring-1 ring-inset ${
                      errors.category ? 'border-green-500 ring-green-500' : 'border-green-500/30 ring-transparent'
                    } placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-green-500 focus:border-green-500 sm:text-sm sm:leading-6 px-4 transition-all duration-300`}
                    placeholder="e.g., Electronics"
                  />
                  {errors.category && (
                    <p className="mt-2 text-sm text-green-400 font-semibold flex items-center">
                      <AlertTriangle className="w-4 h-4 mr-1" />
                      {errors.category}
                    </p>
                  )}
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="quantity" className="block text-sm font-bold leading-6 text-green-400 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Quantity
                </label>
                <div className="mt-2">
                  <input
                    type="number"
                    name="quantity"
                    id="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    className={`block w-full rounded-xl glass-effect-light border-2 py-3 text-white shadow-lg ring-1 ring-inset ${
                      errors.quantity ? 'border-green-500 ring-green-500' : 'border-green-500/30 ring-transparent'
                    } placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-green-500 focus:border-green-500 sm:text-sm sm:leading-6 px-4 transition-all duration-300`}
                    placeholder="0"
                    min="0"
                  />
                  {errors.quantity && (
                    <p className="mt-2 text-sm text-green-400 font-semibold flex items-center">
                      <AlertTriangle className="w-4 h-4 mr-1" />
                      {errors.quantity}
                    </p>
                  )}
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="price" className="block text-sm font-bold leading-6 text-green-400 flex items-center">
                  <DollarSign className="w-4 h-4 mr-2" />
                  Price ($)
                </label>
                <div className="mt-2">
                  <input
                    type="number"
                    name="price"
                    id="price"
                    value={formData.price}
                    onChange={handleChange}
                    step="0.01"
                    className={`block w-full rounded-xl glass-effect-light border-2 py-3 text-white shadow-lg ring-1 ring-inset ${
                      errors.price ? 'border-green-500 ring-green-500' : 'border-green-500/30 ring-transparent'
                    } placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-green-500 focus:border-green-500 sm:text-sm sm:leading-6 px-4 transition-all duration-300`}
                    placeholder="0.00"
                    min="0.01"
                  />
                  {errors.price && (
                    <p className="mt-2 text-sm text-green-400 font-semibold flex items-center">
                      <AlertTriangle className="w-4 h-4 mr-1" />
                      {errors.price}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-x-6 border-t border-green-500/20 px-4 py-6 sm:px-8">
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
              <Check className="w-4 h-4" />
              <span>Add Product</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
