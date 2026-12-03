import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from './config';
import Header from './Header';
import Footer from './Footer';

const branchDetails = [
  { match: 'narsingi', hours: '9:00 AM - 10:00 PM', phone: '+91 70750 04435' },
  { match: 'nanakramguda', hours: '9:00 AM - 9:00 PM', phone: '+91 92912 55974' },
  { match: 'nallagandla', hours: '10:00 AM - 9:00 PM', phone: '+91 70758 84435' },
];

const StoreInformation = ({ store }) => {
  const displayName = String(store.name || '').replace(/^Kidddy Palace(?=\s|$)/i, 'Kiddy Palace');
  const branch = branchDetails.find((item) => displayName.toLowerCase().includes(item.match));
  const phone = store.phone || branch?.phone || '';
  const phoneDigits = phone.replace(/\D/g, '');
  const whatsappNumber = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;
  const address = [store.address, store.city, store.state, store.postal_code].filter(Boolean).join(', ');
  const mapQuery = store.latitude && store.longitude
    ? `${store.latitude},${store.longitude}`
    : address || displayName;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
  const storeHours = store.open_hours || branch?.hours;

  return (
    <div className="w-full max-w-[500px] rounded-2xl border border-[#ede6d9] bg-[#fffaf1] p-5 shadow-[0_8px_20px_rgba(39,60,46,0.08)]">
      <h2 className="text-xl font-bold text-[#273c2e]">{displayName}</h2>
      {store.address ? <p className="mt-2 text-sm text-[#444]">{store.address}</p> : null}
      <p className="mt-1 text-sm text-[#444]">
        {[store.city, store.state, store.postal_code].filter(Boolean).join(', ')}
      </p>
      {phone ? <a href={`tel:${phoneDigits}`} className="mt-2 block text-sm text-[#444] hover:underline">{phone}</a> : null}
      {store.email ? <a href={`mailto:${store.email}`} className="mt-1 block text-sm text-[#444] hover:underline">{store.email}</a> : null}
      {storeHours ? <p className="mt-2 text-sm font-semibold text-green-700">Opening Hours: {storeHours}</p> : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-[#273c2e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1d3024]"
        >
          View Map
        </a>
        {phone ? (
          <a href={`tel:${phoneDigits}`} className="rounded-lg bg-[#2e79e3] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1f64c2]">
            Call
          </a>
        ) : null}
        {whatsappNumber ? (
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#168c54] px-4 py-2 text-sm font-semibold text-white hover:bg-[#117443]"
          >
            WhatsApp
          </a>
        ) : null}
      </div>
    </div>
  );
};

const StorePhoto = ({ store }) => (
  <div className="h-[360px] w-full max-w-[500px] overflow-hidden rounded-2xl bg-[#eee] shadow-[0_8px_20px_rgba(39,60,46,0.1)]">
    {store.image_url ? (
      <img
        src={`${API_BASE_URL}${store.image_url}`}
        alt={String(store.name || '').replace(/^Kidddy Palace(?=\s|$)/i, 'Kiddy Palace')}
        className="h-full w-full object-contain"
      />
    ) : (
      <div className="grid h-full w-full place-items-center text-2xl font-bold text-[#777]">No Image</div>
    )}
  </div>
);

const StoreLocator = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/stores`)
      .then((response) => {
        if (!response.ok) throw new Error(`Store request failed: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (data && Array.isArray(data.stores)) setStores(data.stores);
      })
      .catch((error) => console.error('Failed to load stores:', error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#273c2e]">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <h1 className="mb-8 text-center text-3xl font-black tracking-tight sm:text-4xl">Our Stores</h1>
        {loading ? (
          <p className="py-12 text-center text-base font-semibold">Loading stores...</p>
        ) : stores.length ? (
          <div className="space-y-12">
            {stores.map((store, index) => (
              <div key={store.id} className="grid items-center justify-items-center gap-8 md:grid-cols-2 md:gap-10">
                {index % 2 === 0 ? (
                  <>
                    <StoreInformation store={store} />
                    <StorePhoto store={store} />
                  </>
                ) : (
                  <>
                    <StorePhoto store={store} />
                    <StoreInformation store={store} />
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-slate-600">Store information is currently unavailable.</p>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default StoreLocator;
