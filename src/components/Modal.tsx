import React from 'react'

interface ModalProps {
    isOpen: boolean
    title: string
    message: string
    onConfirm: () => void
    onCancel: () => void
}

export default function Modal({ isOpen, title, message, onConfirm, onCancel }: ModalProps) {
    if (!isOpen) return null

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>{title}</h3>
                <p>{message}</p>
                <div className="modal-actions">
                    <button className="btn-cancel" onClick={onCancel}>취소</button>
                    <button className="btn-confirm" onClick={onConfirm}>확인</button>
                </div>
            </div>

            <style>{`
        .modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }
        .modal-content {
          background: #1a202c;
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 2rem;
          border-radius: 12px;
          min-width: 300px;
          text-align: center;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
        }
        .modal-content h3 {
          margin-top: 0;
          color: #fff;
        }
        .modal-content p {
          color: #cbd5e0;
          margin-bottom: 2rem;
        }
        .modal-actions {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }
        .modal-actions button {
          padding: 0.5rem 1.5rem;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          font-weight: bold;
        }
        .btn-cancel {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }
        .btn-cancel:hover { background: rgba(255, 255, 255, 0.2); }
        .btn-confirm {
          background: #e53e3e;
          color: white;
        }
        .btn-confirm:hover { background: #c53030; }
      `}</style>
        </div>
    )
}
