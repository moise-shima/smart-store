import { useState } from 'react';
import { useProducts, Sale } from '../hooks/useProducts';
import { ArrowLeft, RotateCcw, AlertTriangle } from 'lucide-react';

interface RefundModalProps {
  isOpen: boolean;
  sale: Sale | null;
  onClose: () => void;
  onRefund: () => void;
}

export default function RefundModal({ isOpen, sale, onClose, onRefund }: RefundModalProps) {
  const { refundSale } = useProducts();
  const [refundQuantity, setRefundQuantity] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  if (!isOpen || !sale) return null;

  const handleRefund = () => {
    const quantity = parseInt(refundQuantity);
    
    if (!quantity || quantity <= 0) {
      setError('Please enter a valid quantity');
      return;
    }

    if (quantity > sale.quantity) {
      setError('Refund quantity cannot exceed sale quantity');
      return;
    }

    if (!reason.trim()) {
      setError('Please provide a reason for the refund');
      return;
    }

    try {
      refundSale(sale.id, quantity, reason);
      setRefundQuantity('');
      setReason('');
      setError('');
      onRefund();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Refund failed');
    }
  };

  const handleClose = () => {
    setRefundQuantity('');
    setReason('');
    setError('');
    onClose();
  };

  return (
    <div className="relative z-50" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"></div>

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <div className="relative transform overflow-hidden rounded-2xl glass-effect border-2 border-orange-500/50 text-left shadow-2xl shadow-orange-500/30 transition-all sm:my-8 sm:w-full sm:max-w-lg slide-in">
            <div className="px-6 pb-4 pt-6 sm:p-8 sm:pb-6">
              <div className="sm:flex sm:items-start">
                <div className="mx-auto flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-orange-600/20 border-2 border-orange-500 sm:mx-0 sm:h-14 sm:w-14 shadow-lg shadow-orange-500/50">
                  <RotateCcw className="h-8 w-8 text-orange-400" />
                </div>
                <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                  <h3 className="text-xl font-bold leading-6 text-orange-400 flex items-center" id="modal-title">
                    <RotateCcw className="w-5 h-5 mr-2" />
                    Process Refund
                  </h3>
                  <div className="mt-3">
                    <div className="text-sm text-gray-300 space-y-2">
                      <p>Refund for: <span className="font-bold text-white">{sale.productName}</span></p>
                      <p>Original sale quantity: <span className="font-bold text-white">{sale.quantity}</span></p>
                      <p>Unit price: <span className="font-bold text-green-400">${sale.unitPrice.toFixed(2)}</span></p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="refundQuantity" className="block text-sm font-bold leading-6 text-orange-400">
                    Refund Quantity
                  </label>
                  <input
                    type="number"
                    id="refundQuantity"
                    min="1"
                    max={sale.quantity}
                    value={refundQuantity}
                    onChange={(e) => setRefundQuantity(e.target.value)}
                    className="mt-2 block w-full rounded-xl glass-effect-light border-2 border-orange-500/30 text-white placeholder-gray-500 shadow-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500/50 sm:text-sm py-3 px-4 transition-all duration-300"
                    placeholder="Enter quantity to refund"
                  />
                </div>

                <div>
                  <label htmlFor="reason" className="block text-sm font-bold leading-6 text-orange-400">
                    Refund Reason
                  </label>
                  <textarea
                    id="reason"
                    rows={3}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="mt-2 block w-full rounded-xl glass-effect-light border-2 border-orange-500/30 text-white placeholder-gray-500 shadow-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500/50 sm:text-sm py-3 px-4 transition-all duration-300"
                    placeholder="Enter reason for refund (e.g., customer return, defective product, etc.)"
                  />
                </div>

                {error && (
                  <p className="text-sm text-red-400 font-semibold flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-1" />
                    {error}
                  </p>
                )}

                {refundQuantity && (
                  <div className="glass-effect-light rounded-lg p-3 border border-orange-500/30">
                    <p className="text-sm text-orange-300">
                      Refund amount: <span className="font-bold text-white">
                        ${(parseInt(refundQuantity) * sale.unitPrice).toFixed(2)}
                      </span>
                    </p>
                  </div>
                )}
              </div>
            </div>
            <div className="glass-effect-light px-6 py-4 sm:flex sm:flex-row-reverse sm:px-8 border-t border-orange-500/20">
              <button
                type="button"
                onClick={handleRefund}
                className="inline-flex w-full justify-center rounded-xl bg-gradient-to-r from-orange-600 to-orange-700 px-6 py-3 text-sm font-bold text-white shadow-xl hover:from-orange-500 hover:to-orange-600 sm:ml-3 sm:w-auto transition-all duration-300 transform hover:scale-105 shadow-orange-500/50 items-center space-x-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Process Refund</span>
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="mt-3 inline-flex w-full justify-center rounded-xl px-6 py-3 text-sm font-bold text-gray-300 shadow-sm border-2 border-gray-600 hover:border-gray-400 hover:text-white sm:mt-0 sm:w-auto transition-all duration-300 transform hover:scale-105 items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Cancel</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
