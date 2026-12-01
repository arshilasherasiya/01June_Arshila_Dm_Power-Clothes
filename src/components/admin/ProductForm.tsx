'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Product } from '@/types';
import { categories } from '@/data';
import toast from 'react-hot-toast';
import { createBrowserSupabaseClient, isSupabaseBrowserConfigured } from '@/lib/supabase/client';
import { Upload } from 'lucide-react';

interface ProductFormProps {
  initialProduct?: Product;
  mode: 'create' | 'edit';
}

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];

export function ProductForm({ initialProduct, mode }: ProductFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [name, setName] = useState(initialProduct?.name || '');
  const [sku, setSku] = useState(initialProduct?.sku || '');
  const [description, setDescription] = useState(initialProduct?.description || '');
  const [detailedDescription, setDetailedDescription] = useState(
    initialProduct?.detailed_description || ''
  );
  const [category, setCategory] = useState(initialProduct?.category || categories[0].slug);
  const [subcategory, setSubcategory] = useState(initialProduct?.subcategory || '');
  const [price, setPrice] = useState(String(initialProduct?.price || ''));
  const [discountedPrice, setDiscountedPrice] = useState(
    initialProduct?.discounted_price ? String(initialProduct.discounted_price) : ''
  );
  const [stock, setStock] = useState(String(initialProduct?.stock ?? 25));
  const [status, setStatus] = useState<'active' | 'draft' | 'archived'>(
    initialProduct?.status || 'active'
  );
  const [sizes, setSizes] = useState<string[]>(initialProduct?.sizes || ['S', 'M', 'L', 'XL']);
  const [colorsText, setColorsText] = useState(
    initialProduct?.colors.map((c) => `${c.name}:${c.hex}`).join(', ') || 'Black:#171717, Ivory:#FFFFF0'
  );
  const [imagesText, setImagesText] = useState(
    initialProduct?.images.join('\n') || ''
  );
  const [fabric, setFabric] = useState(initialProduct?.fabric || '');
  const [fit, setFit] = useState(initialProduct?.fit || '');
  const [careInstructions, setCareInstructions] = useState(
    initialProduct?.care_instructions || ''
  );
  const [isFeatured, setIsFeatured] = useState(Boolean(initialProduct?.is_featured));
  const [isNewArrival, setIsNewArrival] = useState(Boolean(initialProduct?.is_new_arrival));
  const [isBestseller, setIsBestseller] = useState(Boolean(initialProduct?.is_bestseller));

  const selectedCatObj = categories.find((c) => c.slug === category);

  const toggleSize = (size: string) => {
    setSizes((prev) => (prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!isSupabaseBrowserConfigured()) {
      toast.error('Configure Supabase Storage first or paste an image URL below.');
      return;
    }
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;

    setUploading(true);
    try {
      const filePath = `products/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '')}`;
      const { error } = await supabase.storage.from('product-images').upload(filePath, file);
      if (error) {
        toast.error(error.message);
        return;
      }
      const { data } = supabase.storage.from('product-images').getPublicUrl(filePath);
      setImagesText((prev) => (prev ? `${prev}\n${data.publicUrl}` : data.publicUrl));
      toast.success('Image uploaded to Supabase Storage');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const parsedColors = colorsText
      .split(',')
      .map((entry) => {
        const [colName, colHex] = entry.split(':').map((s) => s.trim());
        return colName ? { name: colName, hex: colHex || '#171717' } : null;
      })
      .filter(Boolean);

    const parsedImages = imagesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name,
      sku,
      description,
      detailed_description: detailedDescription,
      category,
      subcategory,
      price: Number(price),
      discounted_price: discountedPrice ? Number(discountedPrice) : null,
      stock: Number(stock),
      status,
      sizes,
      colors: parsedColors,
      images: parsedImages,
      fabric,
      fit,
      care_instructions: careInstructions,
      is_featured: isFeatured,
      is_new_arrival: isNewArrival,
      is_bestseller: isBestseller,
    };

    try {
      const endpoint =
        mode === 'create' ? '/api/products' : `/api/products/${initialProduct?.id}`;
      const res = await fetch(endpoint, {
        method: mode === 'create' ? 'POST' : 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Failed to save product');
        return;
      }
      toast.success(mode === 'create' ? 'Product created' : 'Product updated');
      router.push('/admin/products');
      router.refresh();
    } catch {
      toast.error('Network error while saving product');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-xl shadow-soft space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="text-xs uppercase font-medium text-charcoal block mb-1.5">Product Name *</label>
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="text-xs uppercase font-medium text-charcoal block mb-1.5">SKU *</label>
          <input type="text" required value={sku} onChange={(e) => setSku(e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="text-xs uppercase font-medium text-charcoal block mb-1.5">Category *</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-field">
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs uppercase font-medium text-charcoal block mb-1.5">Subcategory</label>
          <select value={subcategory} onChange={(e) => setSubcategory(e.target.value)} className="input-field">
            <option value="">Select Subcategory</option>
            {selectedCatObj?.subcategories?.map((sub) => (
              <option key={sub.slug} value={sub.slug}>{sub.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs uppercase font-medium text-charcoal block mb-1.5">Regular Price (INR) *</label>
          <input type="number" required min={0} value={price} onChange={(e) => setPrice(e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="text-xs uppercase font-medium text-charcoal block mb-1.5">Discounted Price (INR)</label>
          <input type="number" min={0} value={discountedPrice} onChange={(e) => setDiscountedPrice(e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="text-xs uppercase font-medium text-charcoal block mb-1.5">Inventory Stock *</label>
          <input type="number" required min={0} value={stock} onChange={(e) => setStock(e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="text-xs uppercase font-medium text-charcoal block mb-1.5">Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value as 'active' | 'draft' | 'archived')} className="input-field">
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      <div>
        <label className="text-xs uppercase font-medium text-charcoal block mb-1.5">Short Description</label>
        <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="input-field" />
      </div>

      <div>
        <label className="text-xs uppercase font-medium text-charcoal block mb-1.5">Detailed Description</label>
        <textarea rows={4} value={detailedDescription} onChange={(e) => setDetailedDescription(e.target.value)} className="input-field" />
      </div>

      <div>
        <label className="text-xs uppercase font-medium text-charcoal block mb-2">Available Sizes</label>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggleSize(s)}
              className={`px-3 py-1.5 text-xs rounded border ${
                sizes.includes(s) ? 'bg-primary text-white border-primary' : 'bg-white border-beige-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs uppercase font-medium text-charcoal block mb-1.5">
          Colors (Format: Name:#HEX, comma-separated)
        </label>
        <input type="text" value={colorsText} onChange={(e) => setColorsText(e.target.value)} className="input-field" />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs uppercase font-medium text-charcoal">
            Product Image URLs (one per line)
          </label>
          <label className="inline-flex items-center gap-1.5 text-xs text-rose cursor-pointer hover:underline">
            <Upload size={14} /> {uploading ? 'Uploading...' : 'Upload to Supabase Storage'}
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
        </div>
        <textarea
          rows={3}
          value={imagesText}
          onChange={(e) => setImagesText(e.target.value)}
          placeholder="https://..."
          className="input-field"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="text-xs uppercase font-medium text-charcoal block mb-1.5">Fabric</label>
          <input type="text" value={fabric} onChange={(e) => setFabric(e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="text-xs uppercase font-medium text-charcoal block mb-1.5">Fit</label>
          <input type="text" value={fit} onChange={(e) => setFit(e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="text-xs uppercase font-medium text-charcoal block mb-1.5">Care Instructions</label>
          <input type="text" value={careInstructions} onChange={(e) => setCareInstructions(e.target.value)} className="input-field" />
        </div>
      </div>

      <div className="flex flex-wrap gap-6 pt-2">
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} className="rounded text-primary focus:ring-rose" />
          Featured Product
        </label>
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input type="checkbox" checked={isNewArrival} onChange={(e) => setIsNewArrival(e.target.checked)} className="rounded text-primary focus:ring-rose" />
          New Arrival
        </label>
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input type="checkbox" checked={isBestseller} onChange={(e) => setIsBestseller(e.target.checked)} className="rounded text-primary focus:ring-rose" />
          Bestseller
        </label>
      </div>

      <div className="flex gap-3 pt-4 border-t border-beige-200">
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? 'Saving...' : mode === 'create' ? 'Create Product' : 'Save Changes'}
        </button>
        <button type="button" onClick={() => router.push('/admin/products')} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}
