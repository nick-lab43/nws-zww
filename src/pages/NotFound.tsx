import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center py-24">
      <div className="container-nws max-w-3xl text-center">
        <p className="eyebrow-nws justify-center">404 · Page not found</p>
        <h1 className="heading-nws text-4xl md:text-6xl mb-5">This page isn&apos;t here.</h1>
        <p className="text-secondary-nws text-lg max-w-xl mx-auto mb-8">
          The address may be incorrect, or the page may have moved. Use the links below to continue.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link to="/" className="btn-primary-nws inline-flex items-center justify-center gap-2"><Home size={16}/> Back to Home</Link>
          <Link to="/contact" className="btn-secondary-nws inline-flex items-center justify-center gap-2"><ArrowLeft size={16}/> Contact NWS</Link>
        </div>
      </div>
    </main>
  );
}
