import { useState, useEffect } from 'react';

export interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
}

export interface Sale {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
  timestamp: Date;
}

export interface Refund {
  id: string;
  saleId: string;
  productId: string;
  productName: string;
  quantity: number;
  amount: number;
  reason: string;
  timestamp: Date;
}

const STORAGE_KEY = 'smartstore_products';
const SALES_KEY = 'smartstore_sales';
const REFUNDS_KEY = 'smartstore_refunds';

const initialProducts: Product[] = [
  { id: 'P001', name: 'Laptop', category: 'Electronics', quantity: 15, price: 899.99 },
  { id: 'P002', name: 'Office Chair', category: 'Furniture', quantity: 25, price: 149.99 },
  { id: 'P003', name: 'Notebook Set', category: 'Stationery', quantity: 100, price: 12.99 },
  { id: 'P004', name: 'Desk Lamp', category: 'Electronics', quantity: 30, price: 34.99 },
  { id: 'P005', name: 'Water Bottle', category: 'Accessories', quantity: 50, price: 15.99 },
];

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : initialProducts;
  });

  const [sales, setSales] = useState<Sale[]>(() => {
    const stored = localStorage.getItem(SALES_KEY);
    return stored ? JSON.parse(stored).map((s: any) => ({ ...s, timestamp: new Date(s.timestamp) })) : [];
  });

  const [refunds, setRefunds] = useState<Refund[]>(() => {
    const stored = localStorage.getItem(REFUNDS_KEY);
    return stored ? JSON.parse(stored).map((r: any) => ({ ...r, timestamp: new Date(r.timestamp) })) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(SALES_KEY, JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem(REFUNDS_KEY, JSON.stringify(refunds));
  }, [refunds]);

  const addProduct = (product: Product) => {
    setProducts([...products, product]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const getProduct = (id: string) => {
    return products.find(p => p.id === id);
  };

  const sellProduct = (productId: string, quantity: number) => {
    const product = products.find(p => p.id === productId);
    if (!product || product.quantity < quantity) {
      throw new Error('Insufficient stock');
    }

    // Update product quantity
    setProducts(products.map(p => 
      p.id === productId ? { ...p, quantity: p.quantity - quantity } : p
    ));

    // Create sale record
    const sale: Sale = {
      id: `S${Date.now()}`,
      productId,
      productName: product.name,
      quantity,
      unitPrice: product.price,
      total: product.price * quantity,
      timestamp: new Date(),
    };

    setSales([...sales, sale]);
  };

  const refundSale = (saleId: string, quantity: number, reason: string) => {
    const sale = sales.find(s => s.id === saleId);
    if (!sale) {
      throw new Error('Sale not found');
    }
    if (quantity > sale.quantity) {
      throw new Error('Refund quantity exceeds sale quantity');
    }

    // Update product quantity (add back to inventory)
    setProducts(products.map(p => 
      p.id === sale.productId ? { ...p, quantity: p.quantity + quantity } : p
    ));

    // Create refund record
    const refund: Refund = {
      id: `R${Date.now()}`,
      saleId,
      productId: sale.productId,
      productName: sale.productName,
      quantity,
      amount: sale.unitPrice * quantity,
      reason,
      timestamp: new Date(),
    };

    setRefunds([...refunds, refund]);
  };

  const clearRevenueData = () => {
    setSales([]);
    setRefunds([]);
  };

  const getTotalRevenue = () => {
    const totalSales = sales.reduce((total, sale) => total + sale.total, 0);
    const totalRefunds = refunds.reduce((total, refund) => total + refund.amount, 0);
    return totalSales - totalRefunds;
  };

  return {
    products,
    sales,
    refunds,
    addProduct,
    updateProduct,
    deleteProduct,
    getProduct,
    sellProduct,
    refundSale,
    clearRevenueData,
    getTotalRevenue,
  };
}
