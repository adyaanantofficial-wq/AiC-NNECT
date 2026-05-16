"use client";

import { useToastStore, ToastType } from "@/lib/toast-store";
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from "lucide-react";

const toastIcons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
};

const toastColors = {
  success: { bg: "bg-green-500/20", border: "border-green-500/30", text: "text-green-400" },
  error: { bg: "bg-red-500/20", border: "border-red-500/30", text: "text-red-400" },
  info: { bg: "bg-blue-500/20", border: "border-blue-500/30", text: "text-blue-400" },
  warning: { bg: "bg-yellow-500/20", border: "border-yellow-500/30", text: "text-yellow-400" },
};

export function ToastContainer() {
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="fixed bottom-4 right-4 space-y-3 z-50 pointer-events-none">
      {toasts.map((toast) => {
        const Icon = toastIcons[toast.type as ToastType];
        const colors = toastColors[toast.type as ToastType];

        return (
          <div
            key={toast.id}
            className={`${colors.bg} ${colors.border} border rounded-lg p-4 flex items-start gap-3 pointer-events-auto max-w-sm animate-in fade-in slide-in-from-right duration-300`}
          >
            <Icon className={`${colors.text} flex-shrink-0 mt-0.5`} size={20} />
            <p className={`${colors.text} text-sm flex-1`}>{toast.message}</p>
            <button
              onClick={() => removeToast(toast.id)}
              className={`${colors.text} hover:opacity-70 transition flex-shrink-0`}
            >
              <X size={18} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
