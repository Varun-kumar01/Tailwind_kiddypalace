import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const NotFound = () => (
  <div className="flex min-h-screen flex-col bg-[#f8f5ee] text-[#1b3137]">
    <Header />
    <main className="grid flex-1 place-items-center px-4 py-16">
      <section className="w-full max-w-xl rounded-3xl border border-[#d8e5e7] bg-white p-8 text-center shadow-[0_12px_30px_rgba(27,49,55,0.1)]">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f01c71]">404</p>
        <h1 className="mt-2 text-3xl font-black">Page not found</h1>
        <p className="mt-3 text-slate-600">The page you’re looking for may have moved or is no longer available.</p>
        <Link to="/" className="mt-6 inline-flex rounded-xl bg-[#f01c71] px-5 py-3 font-semibold text-white hover:bg-[#d91461]">
          Return to Home
        </Link>
      </section>
    </main>
    <Footer />
  </div>
);

export default NotFound;
