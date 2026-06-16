import { useState, useCallback, createContext, useContext } from 'react';
import '../admin/AdminShared.css';

/* =============================================
   STAT CARD
   ============================================= */
export function StatCard({ label, value, sub }) {
  return (
    <div className="stat-card">
      <p className="stat-card-label">{label}</p>
      <p className="stat-card-value">{value}</p>
      {sub && <p className="stat-card-sub">{sub}</p>}
    </div>
  );
}

/* =============================================
   TOGGLE
   ============================================= */
export function Toggle({ active, onToggle, label }) {
  return (
    <button className="admin-toggle" onClick={onToggle} type="button">
      <div className={`toggle-track${active ? ' active' : ''}`}>
        <div className="toggle-thumb" />
      </div>
      {label && <span className="toggle-label">{label}</span>}
    </button>
  );
}

/* =============================================
   TOAST SYSTEM
   ============================================= */
const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            <span>{toast.message}</span>
            <button className="toast-close" onClick={() => removeToast(toast.id)}>
              ×
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

/* =============================================
   MODAL
   ============================================= */
export function Modal({ title, onClose, children }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* =============================================
   FILE DROPZONE
   ============================================= */
export function FileDropzone({ onFileDrop, accept, label, currentFile }) {
  const [isDragActive, setIsDragActive] = useState(false);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave" || e.type === "drop") {
      setIsDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileDrop(e.dataTransfer.files[0]);
    }
  }, [onFileDrop]);

  const handleChange = useCallback((e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onFileDrop(e.target.files[0]);
    }
  }, [onFileDrop]);

  return (
    <div
      className={`file-dropzone ${isDragActive ? 'active' : ''}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input 
        type="file" 
        accept={accept} 
        onChange={handleChange} 
        className="file-dropzone-input"
        id={`file-upload-${label.replace(/\s+/g, '-').toLowerCase()}`}
      />
      <label htmlFor={`file-upload-${label.replace(/\s+/g, '-').toLowerCase()}`} className="file-dropzone-label">
        <div className="file-dropzone-content">
          <p>{label}</p>
          <span className="file-dropzone-sub">Drag & drop or click to browse</span>
          {currentFile && <p className="file-dropzone-current">Current: {currentFile}</p>}
        </div>
      </label>
    </div>
  );
}
