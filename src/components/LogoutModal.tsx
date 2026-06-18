import React from 'react';
import { LogOut, X } from 'lucide-react';

interface LogoutModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export default function LogoutModal({ onConfirm, onCancel }: LogoutModalProps) {
  return (
    <div className="fixed inset-0 z-50 bg-[#1e1a17]/40 backdrop-blur-xs flex items-center justify-center p-6 animate-fade-in">
      <div className="relative w-full max-w-sm bg-warm-card border-2 border-warm-border rounded-2xl p-6 shadow-xl animate-scale-up">
        {/* Close Button */}
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 text-warm-text/40 hover:text-warm-text/75 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Core Content */}
        <div className="text-center mt-3">
          <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 mx-auto mb-4">
            <LogOut className="w-5 h-5" />
          </div>

          <h3 className="text-lg font-extrabold text-warm-text">Pause Your Adventure?</h3>
          <p className="text-xs text-warm-text/60 mt-2 leading-relaxed">
            Are you sure you want to log out? Your streak, Level progress, and earned achievements will be securely persisted on your local terminal workspace.
          </p>
        </div>

        {/* Actions Button Row */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <button
            id="cancel-logout-btn"
            onClick={onCancel}
            className="py-2.5 rounded-xl border border-warm-border text-warm-text font-bold text-xs hover:bg-warm-cream transition-colors cursor-pointer"
          >
            Keep Learning
          </button>
          <button
            id="confirm-logout-btn"
            onClick={onConfirm}
            className="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
          >
            Yes, Log Out
          </button>
        </div>
      </div>
    </div>
  );
}
