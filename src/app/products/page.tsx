import { Suspense } from 'react';
import type { Metadata } from 'next';
import ProductsClient from './ProductsClient';

export const metadata: Metadata = {
  title: 'Catálogo de Productos',
  description: 'Catálogo de accesorios para cimbra en CDMX: silletas, puntales, cuñas, moños, PVC, desmoldante, vigas H20. Cotiza y recibe en obra en 24h.',
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductsClient />
    </Suspense>
  );
}
