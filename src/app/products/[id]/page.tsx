import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Product, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`${API_URL}/products/${id}`, {
      cache: 'no-store',
    });

    if (!res.ok) return null;

    const data: ApiResponse<Product> = await res.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/"
        className="inline-block mb-6 text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
      >
        ← Volver a productos
      </Link>

      <div className="bg-white border-2 border-indigo-200 rounded-lg p-8 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Imagen del producto */}
          <div className="w-full">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.nombre}
                className="w-full h-auto rounded-lg border-2 border-indigo-200 shadow-md object-cover"
              />
            ) : (
              <div className="w-full h-64 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg border-2 border-indigo-200 flex items-center justify-center">
                <span className="text-gray-400 text-lg">Sin imagen</span>
              </div>
            )}
          </div>

          {/* Información del producto */}
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
              {product.nombre}
            </h1>

            <div className="text-3xl font-bold text-purple-600 mb-6">
              ${product.precio}
            </div>

            {product.descripcion && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Descripción
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {product.descripcion}
                </p>
              </div>
            )}

            <div className="pt-6 border-t border-indigo-200 text-sm text-indigo-600">
              ID del producto: {product.id}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
