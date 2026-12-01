'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice } from '@/data';
import toast from 'react-hot-toast';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/products?includeAll=1');
      const data = await res.json();
      setProducts(data.products || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleQuickUpdate = async (id: string, updates: { stock?: number; status?: string }) => {
    const res = await fetch(`/api/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error || 'Failed to update product');
      return;
    }
    toast.success('Inventory updated');
    loadProducts();
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"?`)) return;
    const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error || 'Failed to delete product');
      return;
    }
    toast.success('Product deleted');
    loadProducts();
  };

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl text-charcoal">Products &amp; Inventory</h1>
          <p className="text-sm text-primary-500 mt-1">Manage catalog items, pricing, discounts, and stock levels.</p>
        </div>
        <Link href="/admin/products/new" className="btn-primary gap-2 text-xs">
          <Plus size={15} /> Add Product
        </Link>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-soft flex items-center gap-3">
        <Search size={18} className="text-primary-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by product name, SKU, or category..."
          className="flex-1 text-sm bg-transparent focus:outline-none"
        />
      </div>

      <div className="bg-white rounded-xl shadow-soft overflow-hidden">
        {loading ? (
          <div className="p-8"><div className="h-48 skeleton rounded" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-beige-50 border-b border-beige-200 text-xs uppercase text-primary-500">
                  <th className="py-3.5 px-4">Product</th>
                  <th className="py-3.5 px-4">SKU</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Stock</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-beige-100">
                {filtered.map((product) => (
                  <tr key={product.id} className="hover:bg-beige-50/60">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-12 rounded overflow-hidden bg-beige-100 flex-shrink-0">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <span className="font-medium text-charcoal">{product.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-primary-500">{product.sku}</td>
                    <td className="py-3 px-4 capitalize text-primary-600">
                      {product.category.replace(/-/g, ' ')}
                    </td>
                    <td className="py-3 px-4 font-medium">
                      {formatPrice(product.discounted_price ?? product.price)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleQuickUpdate(product.id, { stock: Math.max(0, product.stock - 1) })}
                          className="w-6 h-6 rounded border border-beige-300 hover:bg-beige-100 text-xs"
                          aria-label={`Decrease stock for ${product.name}`}
                        >
                          -
                        </button>
                        <span
                          className={`px-2 py-0.5 text-xs rounded font-medium min-w-[2.25rem] text-center ${
                            product.stock <= 10 ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {product.stock}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleQuickUpdate(product.id, { stock: product.stock + 1 })}
                          className="w-6 h-6 rounded border border-beige-300 hover:bg-beige-100 text-xs"
                          aria-label={`Increase stock for ${product.name}`}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={product.status}
                        onChange={(e) => handleQuickUpdate(product.id, { status: e.target.value })}
                        className="border border-beige-300 rounded px-2 py-1 text-xs capitalize bg-white"
                      >
                        <option value="active">Active</option>
                        <option value="draft">Draft</option>
                        <option value="archived">Archived</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={`/admin/products/${product.id}`}
                          className="p-1.5 text-primary-500 hover:text-primary"
                          aria-label={`Edit ${product.name}`}
                        >
                          <Edit size={16} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(product.id, product.name)}
                          className="p-1.5 text-primary-400 hover:text-red-600"
                          aria-label={`Delete ${product.name}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
