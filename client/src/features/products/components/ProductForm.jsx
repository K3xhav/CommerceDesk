import FormField from '../../../components/forms/FormField';

function ProductForm({ form, errors, onChange, onSubmit, onCancel, isEditing }) {
  return (
    <form className='product-form' onSubmit={onSubmit}>
      <FormField
        label='Product name'
        value={form.name}
        onChange={onChange('name')}
        error={errors.name}
        placeholder='Wireless keyboard'
      />
      <FormField
        label='Category'
        value={form.category}
        onChange={onChange('category')}
        error={errors.category}
        placeholder='Accessories'
      />
      <FormField
        label='Description'
        as='textarea'
        rows='5'
        value={form.description}
        onChange={onChange('description')}
        error={errors.description}
        placeholder='Short product summary for the dashboard.'
      />
      <div className='form-grid'>
        <FormField
          label='Price'
          type='number'
          min='0'
          step='0.01'
          value={form.price}
          onChange={onChange('price')}
          error={errors.price}
        />
        <FormField
          label='Stock'
          type='number'
          min='0'
          step='1'
          value={form.stock}
          onChange={onChange('stock')}
          error={errors.stock}
        />
      </div>

      <div className='form-actions'>
        <button className='button' type='submit'>
          {isEditing ? 'Update product' : 'Create product'}
        </button>
        <button className='button button--ghost' type='button' onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ProductForm;
