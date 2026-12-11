import { useEffect, useRef } from 'react';
import { pauseScroll, resumeScroll } from '../utils/scroll.js';

/* Controlled wrapper around the native <dialog> element.
   "open" decides visibility; "onClose" is called for Esc / native close. */
export default function Modal({ id, open, onClose, scrollKey, children }) {
  const ref = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (open) pauseScroll();
    else if (wasOpen.current) resumeScroll();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (open && ref.current) ref.current.scrollTop = 0;
  }, [open, scrollKey]);

  useEffect(
    () => () => {
      if (wasOpen.current) resumeScroll();
    },
    []
  );

  return (
    <dialog
      id={id}
      ref={ref}
      data-lenis-prevent="true"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (open) onClose();
      }}
    >
      {children}
    </dialog>
  );
}
