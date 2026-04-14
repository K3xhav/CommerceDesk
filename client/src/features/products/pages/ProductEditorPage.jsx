import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ErrorState from '../../../components/ui/ErrorState';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import ProductForm from '../components/ProductForm';
import {
  createProduct,
  getProductById,
  updateProduct
} from '../services/productsService';

const initialForm = {
  name: '',
  description: '',
  category: '',
  price: '',
  stock: ''
};

function validate(form) {
  const errors = {};

  if (!form.name.trim()) errors.name = 'Name is required.';
  if (!form.description.trim()) errors.description = 'Description is required.';
  if (!form.category.trim()) errors.category = 'Category is required.';
  if (!String(form.price).trim()) errors.price = 'Price is required.';
  if (!String(form.stock).trim()) errors.stock = 'Stock is required.';

  return errors;
}

function ProductEditorPage({ mode }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = mode === 'edit';
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEditing);
  const [pageError, setPageError] = useState('');

  useEffect(() => {
    if (!isEditing) return;

    async function loadProduct() {
      try {
        const product = await getProductById(id);
        setForm({
          name: product.name,
          description: product.description,
          category: product.category,
          price: product.price,
          stock: product.stock
        });
      } catch (error) {
        setPageError(
          error?.response?.data?.message || 'Unable to load the selected product.'
        );
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id, isEditing]);

  const handleChange = key => event => {
    setForm(current => ({ ...current, [key]: event.target.value }));
    setErrors(current => ({ ...current, [key]: '' }));
  };

  const handleSubmit = async event => {
    event.preventDefault();
    const nextErrors = validate(form);

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    try {
      if (isEditing) {
        await updateProduct(id, form);
      } else {
        await createProduct(form);
      }

      navigate('/products');
    } catch (error) {
      setPageError(
        error?.response?.data?.message || 'Unable to save the product right now.'
      );
    }
  };

  if (loading) {
    return <LoadingSpinner label='Loading product editor...' />;
  }

  if (pageError && isEditing && !form.name) {
    return <ErrorState message={pageError} />;
  }

  return (
    <section className='surface-card'>
      <div className='section-heading'>
        <div>
          <h2>{isEditing ? 'Edit product' : 'Create product'}</h2>
          <p>Maintain a clean, consistent catalog with simple product forms.</p>
        </div>
      </div>

      {pageError ? <ErrorState title='Save error' message={pageError} /> : null}

      <ProductForm
        form={form}
        errors={errors}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/products')}
        isEditing={isEditing}
      />
    </section>
  );
}

export default ProductEditorPage;
