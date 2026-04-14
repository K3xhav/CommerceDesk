function Modal({ open, title, children, footer }) {
  if (!open) return null;

  return (
    <div className='modal-backdrop' role='presentation'>
      <div className='modal' role='dialog' aria-modal='true' aria-label={title}>
        <div className='modal__header'>
          <h3>{title}</h3>
        </div>
        <div className='modal__body'>{children}</div>
        {footer ? <div className='modal__footer'>{footer}</div> : null}
      </div>
    </div>
  );
}

export default Modal;
