import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  isLoading
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
        
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-text-primary/75 backdrop-blur-sm transition-opacity" 
          aria-hidden="true"
          onClick={() => !isLoading && onCancel()}
        />

        <div className="relative transform overflow-hidden rounded-2xl bg-bg-card px-4 pb-4 pt-5 text-left shadow-lg transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6">
          <div className="absolute right-0 top-0 hidden pr-4 pt-4 sm:block">
            <button
              type="button"
              className="rounded-full p-1 bg-transparent text-text-muted hover:text-accent-gold transition-colors focus:outline-none"
              onClick={() => !isLoading && onCancel()}
            >
              <span className="sr-only">Close</span>
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="sm:flex sm:items-start">
            <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-50 sm:mx-0 sm:h-10 sm:w-10">
              <AlertTriangle className="h-6 w-6 text-status-error" aria-hidden="true" />
            </div>
            <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
              <h3 className="text-xl font-heading font-semibold leading-6 text-text-primary" id="modal-title">
                {title}
              </h3>
              <div className="mt-2">
                <p className="text-sm text-text-secondary">
                  {message}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse gap-3">
            <button
              type="button"
              className="inline-flex w-full justify-center items-center rounded-lg bg-status-error px-4 py-2 text-[0.8rem] tracking-[0.05em] uppercase font-semibold text-white shadow-sm hover:bg-red-700 transition-colors sm:w-auto disabled:opacity-50"
              onClick={onConfirm}
              disabled={isLoading}
            >
              {isLoading ? 'Processing...' : confirmText}
            </button>
            <button
              type="button"
              className="mt-3 inline-flex w-full justify-center items-center rounded-lg bg-white px-4 py-2 text-[0.8rem] tracking-[0.05em] uppercase font-semibold text-text-primary shadow-sm ring-1 ring-inset ring-border-medium hover:bg-bg-secondary transition-colors sm:mt-0 sm:w-auto disabled:opacity-50"
              onClick={onCancel}
              disabled={isLoading}
            >
              {cancelText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
