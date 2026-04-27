import { AlertTriangle, Trash2, ArrowLeft } from 'lucide-react';

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  productId: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirmationModal({
  isOpen,
  productId,
  onConfirm,
  onCancel,
}: DeleteConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div className="relative z-50" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"></div>

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <div className="relative transform overflow-hidden rounded-2xl glass-effect border-2 border-green-500/50 text-left shadow-2xl shadow-green-500/30 transition-all sm:my-8 sm:w-full sm:max-w-lg slide-in">
            <div className="px-6 pb-4 pt-6 sm:p-8 sm:pb-6">
              <div className="sm:flex sm:items-start">
                <div className="mx-auto flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-green-600/20 border-2 border-green-500 sm:mx-0 sm:h-14 sm:w-14 shadow-lg shadow-green-500/50">
                  <AlertTriangle className="h-8 w-8 text-green-400" />
                </div>
                <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                  <h3 className="text-xl font-bold leading-6 text-green-400 flex items-center" id="modal-title">
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    Delete Product
                  </h3>
                  <div className="mt-3">
                    <p className="text-sm text-gray-300">
                      Are you sure you want to delete product <span className="font-bold text-white px-2 py-1 rounded bg-green-500/30 border border-green-500/50">{productId}</span>?
                    </p>
                    <p className="text-sm text-green-300 font-semibold mt-2 flex items-center">
                      <AlertTriangle className="w-4 h-4 mr-1" />
                      This action cannot be undone!
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="glass-effect-light px-6 py-4 sm:flex sm:flex-row-reverse sm:px-8 border-t border-green-500/20">
              <button
                type="button"
                onClick={onConfirm}
                className="inline-flex w-full justify-center rounded-xl bg-gradient-to-r from-green-600 to-green-700 px-6 py-3 text-sm font-bold text-white shadow-xl hover:from-green-500 hover:to-green-600 sm:ml-3 sm:w-auto transition-all duration-300 transform hover:scale-105 shadow-green-500/50 items-center space-x-2"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
              <button
                type="button"
                onClick={onCancel}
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
