import { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, X, Info, AlertCircle } from 'lucide-react';
const ToastContext = createContext(null);
export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);
    const show = useCallback((message, type = 'success') => {
        const id = Date.now() + Math.random();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
    }, []);
    const icons = {
        success: <CheckCircle2 className="w-5 h-5 text-success"/>,
        error: <AlertCircle className="w-5 h-5 text-error"/>,
        info: <Info className="w-5 h-5 text-primary"/>,
        warning: <AlertCircle className="w-5 h-5 text-accent-500"/>,
    };
    return (<ToastContext.Provider value={{ show }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 max-w-sm">
        {toasts.map(t => (<div key={t.id} className="glass shadow-glass rounded-2xl px-5 py-4 flex items-center gap-3 animate-slide-in-right">
            {icons[t.type]}
            <p className="text-sm font-medium text-ink flex-1">{t.message}</p>
            <button onClick={() => setToasts(prev => prev.filter(x => x.id !== t.id))} className="text-ink-light hover:text-ink transition-colors">
              <X className="w-4 h-4"/>
            </button>
          </div>))}
      </div>
    </ToastContext.Provider>);
}
export function useToast() {
    const ctx = useContext(ToastContext);
    if (!ctx)
        throw new Error('useToast must be used within ToastProvider');
    return ctx;
}
