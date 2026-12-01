import { ProductForm } from '@/components/admin/ProductForm';

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl text-charcoal">Add New Product</h1>
        <p className="text-sm text-primary-500 mt-1">Create a new product listing for POWER CLOTHES.</p>
      </div>
      <ProductForm mode="create" />
    </div>
  );
}
