import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface ModalProps {
  show: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'info';
}

export const Modal: React.FC<ModalProps> = ({ 
  show, title, message, onConfirm, onCancel, 
  confirmText = "确认", cancelText = "取消",
  variant = 'danger'
}) => {
  return (
    <AnimatePresence>
      {show && (
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl"
          >
            <div class="flex items-center gap-4">
              <div class={cn(
                "flex h-12 w-12 items-center justify-center rounded-full",
                variant === 'danger' ? "bg-rose-500/10 text-rose-500" : "bg-blue-500/10 text-blue-500"
              )}>
                <AlertTriangle class="h-6 w-6" />
              </div>
              <h3 class="text-xl font-semibold text-slate-100">{title}</h3>
            </div>
            
            <p class="mt-4 text-slate-400">
              {message}
            </p>

            <div class="mt-8 flex justify-end gap-3">
              <button
                onClick={onCancel}
                className="rounded-xl px-4 py-2 font-medium text-slate-400 transition-colors hover:bg-slate-800"
              >
                {cancelText}
              </button>
              <button
                onClick={onConfirm}
                className={cn(
                  "rounded-xl px-6 py-2 font-medium text-white transition-all active:scale-95",
                  variant === 'danger' ? "bg-rose-600 hover:bg-rose-500" : "bg-blue-600 hover:bg-blue-500"
                )}
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
