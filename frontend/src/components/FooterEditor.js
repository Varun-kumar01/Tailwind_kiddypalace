import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from './config';
import footerDefaults from '../utils/footerConfig';

const fieldClass = 'mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800';
const labelClass = 'block text-sm font-semibold text-slate-700';

const FooterEditor = ({ getAdminHeaders, showToast }) => {
  const [footer, setFooter] = useState(footerDefaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    axios.get(`${API_BASE_URL}/api/settings/footer`)
      .then((response) => {
        if (active && response.data?.footer) {
          setFooter({
            ...footerDefaults,
            ...response.data.footer,
            contact: { ...footerDefaults.contact, ...response.data.footer.contact },
          });
        }
      })
      .catch((requestError) => {
        console.error('Failed to load footer settings:', requestError);
        if (active) setError('Could not load saved footer content. Default content is shown; saving will overwrite the current footer.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const updateLink = (group, index, field, value) => {
    setFooter((current) => ({
      ...current,
      [group]: current[group].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const updateContact = (field, value) => {
    setFooter((current) => ({
      ...current,
      contact: { ...current.contact, [field]: value },
    }));
  };

  const updateStoreLine = (index, field, value) => {
    setFooter((current) => ({
      ...current,
      contact: {
        ...current.contact,
        storeLines: current.contact.storeLines.map((line, lineIndex) =>
          lineIndex === index ? { ...line, [field]: value } : line
        ),
      },
    }));
  };

  const saveFooter = async () => {
    setSaving(true);
    setError('');
    try {
      await axios.put(
        `${API_BASE_URL}/api/settings/footer`,
        { footer },
        { headers: getAdminHeaders() }
      );
      window.dispatchEvent(new CustomEvent('footer-updated', { detail: footer }));
      showToast('✅ Footer content saved', 'success');
    } catch (requestError) {
      console.error('Failed to save footer settings:', requestError);
      const message = requestError?.response?.data?.error || 'Failed to save footer content';
      setError(message);
      showToast(`❌ ${message}`, 'error');
    } finally {
      setSaving(false);
    }
  };

  const renderLinks = (group, heading) => (
    <section className="rounded-2xl border border-slate-200 p-4">
      <h3 className="mb-4 text-lg font-bold text-slate-900">{heading}</h3>
      <div className="space-y-4">
        {footer[group].map((item, index) => (
          <div key={`${group}-${index}`} className="grid gap-3 rounded-xl bg-slate-50 p-3 md:grid-cols-3">
            <label className={labelClass}>
              Link text
              <input className={fieldClass} value={item.label} onChange={(event) => updateLink(group, index, 'label', event.target.value)} />
            </label>
            <label className={labelClass}>
              Destination
              <input className={fieldClass} value={item.href} onChange={(event) => updateLink(group, index, 'href', event.target.value)} />
            </label>
            <label className={labelClass}>
              Link description (title)
              <input className={fieldClass} value={item.title} onChange={(event) => updateLink(group, index, 'title', event.target.value)} />
            </label>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_24px_60px_rgba(39,60,46,0.12)] sm:p-8">
      <h2 className="mb-2 text-2xl font-black text-slate-900">Edit Website Footer</h2>
      <p className="mb-6 text-sm text-slate-600">Changes are published to the website footer after saving.</p>

      {loading ? <p className="mb-4 text-sm text-slate-500">Loading footer settings...</p> : null}
      {error ? <p role="alert" className="mb-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p> : null}

      <div className="space-y-5">
        <label className={labelClass}>
          Brand summary
          <textarea
            className={fieldClass}
            rows={4}
            value={footer.brandSummary}
            onChange={(event) => setFooter((current) => ({ ...current, brandSummary: event.target.value }))}
          />
        </label>

        {renderLinks('infoLinks', 'Info links')}
        {renderLinks('quickLinks', 'Quick links')}
        {renderLinks('policyLinks', 'Policy links')}

        <section className="rounded-2xl border border-slate-200 p-4">
          <h3 className="mb-4 text-lg font-bold text-slate-900">Contact details</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <label className={labelClass}>Customer care label<input className={fieldClass} value={footer.contact.customerCareLabel} onChange={(event) => updateContact('customerCareLabel', event.target.value)} /></label>
            <label className={labelClass}>Customer care phone<input className={fieldClass} value={footer.contact.customerCarePhone} onChange={(event) => updateContact('customerCarePhone', event.target.value)} /></label>
            <label className={labelClass}>Email label<input className={fieldClass} value={footer.contact.emailLabel} onChange={(event) => updateContact('emailLabel', event.target.value)} /></label>
            <label className={labelClass}>Email address<input className={fieldClass} value={footer.contact.email} onChange={(event) => updateContact('email', event.target.value)} /></label>
            <label className={labelClass}>Store contact heading<input className={fieldClass} value={footer.contact.storeLinesLabel} onChange={(event) => updateContact('storeLinesLabel', event.target.value)} /></label>
            <label className={labelClass}>Store hours<input className={fieldClass} value={footer.contact.storeHours} onChange={(event) => updateContact('storeHours', event.target.value)} /></label>
          </div>
          <h4 className="mb-3 mt-5 font-bold text-slate-800">Store direct lines</h4>
          <div className="space-y-3">
            {footer.contact.storeLines.map((line, index) => (
              <div key={`store-line-${index}`} className="grid gap-3 rounded-xl bg-slate-50 p-3 md:grid-cols-2">
                <label className={labelClass}>Store name<input className={fieldClass} value={line.label} onChange={(event) => updateStoreLine(index, 'label', event.target.value)} /></label>
                <label className={labelClass}>Phone number<input className={fieldClass} value={line.phone} onChange={(event) => updateStoreLine(index, 'phone', event.target.value)} /></label>
              </div>
            ))}
          </div>
        </section>

        <label className={labelClass}>
          Copyright text
          <input className={fieldClass} value={footer.copyright} onChange={(event) => setFooter((current) => ({ ...current, copyright: event.target.value }))} />
        </label>

        <button
          type="button"
          onClick={saveFooter}
          disabled={loading || saving}
          className="rounded-xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {saving ? 'Saving...' : 'Save Footer'}
        </button>
      </div>
    </div>
  );
};

export default FooterEditor;
