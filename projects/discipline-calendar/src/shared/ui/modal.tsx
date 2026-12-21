"use client";

import { type ReactNode, useEffect, useRef } from "react";

interface ModalProps {
  label: string;
  onClose: () => void;
  children: ReactNode;
}

/** Native dialog: Escape, the close button or a tap outside closes it, and focus stays inside. */
export const Modal = ({ label, onClose, children }: ModalProps) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) ref.current?.close();
      }}
    >
      <div className="modal__body">
        <button type="button" className="modal__close" aria-label="Close" onClick={() => ref.current?.close()}>
          <svg viewBox="0 0 20 20" aria-hidden>
            <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="3" />
          </svg>
        </button>
        {children}
      </div>
    </dialog>
  );
};
