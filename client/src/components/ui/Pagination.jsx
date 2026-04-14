function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className='pagination'>
      <button
        className='button button--ghost'
        type='button'
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
      >
        Previous
      </button>
      <span className='pagination__summary'>
        Page {page} of {totalPages}
      </span>
      <button
        className='button button--ghost'
        type='button'
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
