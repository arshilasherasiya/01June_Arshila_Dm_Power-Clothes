import { notFound } from 'next/navigation';
import { getProductById } from '@/lib/store-data';
import { ProductForm } from '@/components/admin/ProductForm';

export const dynamic = 'force-dynamic';

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl text-charcoal">Edit Product</h1>
        <p className="text-sm text-primary-500 mt-1">{product.name} ({product.sku})</p>
      </div>
      <ProductForm initialProduct={product} mode="edit" />
    </div>
  );
}
