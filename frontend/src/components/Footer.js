import React, { useEffect, useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import logo from './assets/kp-logo.png';
import footerDefaults from '../utils/footerConfig';
import { API_BASE_URL } from './config';

const mergeFooterSettings = (footer) => ({
  ...footerDefaults,
  ...footer,
  infoLinks: Array.isArray(footer?.infoLinks) ? footer.infoLinks : footerDefaults.infoLinks,
  quickLinks: Array.isArray(footer?.quickLinks) ? footer.quickLinks : footerDefaults.quickLinks,
  policyLinks: Array.isArray(footer?.policyLinks) ? footer.policyLinks : footerDefaults.policyLinks,
  contact: {
    ...footerDefaults.contact,
    ...footer?.contact,
    storeLines: Array.isArray(footer?.contact?.storeLines)
      ? footer.contact.storeLines
      : footerDefaults.contact.storeLines,
  },
});

const FooterLink = ({ item, className }) => (
  <Link to={item.href} title={item.title} className={className}>
    {item.label}
  </Link>
);

const Footer = () => {
  const [footer, setFooter] = useState(footerDefaults);
  const linkClass = 'text-left transition hover:translate-x-1 hover:text-white';
  const listClass = 'space-y-1 text-xs leading-5';

  useEffect(() => {
    let active = true;
    const fetchFooter = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/settings/footer`);
        if (!response.ok) throw new Error(`Footer settings request failed: ${response.status}`);
        const data = await response.json();
        if (active && data.footer) setFooter(mergeFooterSettings(data.footer));
      } catch (error) {
        console.error('Failed to load footer settings:', error);
      }
    };

    fetchFooter();
    const updateFooter = (event) => {
      if (event.detail) setFooter(mergeFooterSettings(event.detail));
      else fetchFooter();
    };
    window.addEventListener('footer-updated', updateFooter);

    return () => {
      active = false;
      window.removeEventListener('footer-updated', updateFooter);
    };
  }, []);

  const contact = footer.contact;

  return (
    <footer className="bg-[#f01c71] text-white">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-5 xl:gap-10">
          <section className="col-span-2 md:col-span-1">
            <img src={logo} alt="Kiddy Palace" className="mb-3 h-16 w-auto object-contain" />
            <p className="text-xs leading-5">{footer.brandSummary}</p>
          </section>

          <section>
            <h3 className="mb-2 inline-block border-b-2 border-white pb-1 text-sm font-semibold">Info</h3>
            <ul className={listClass}>
              {footer.infoLinks.map((item, index) => (
                <li key={`${item.href}-${index}`}><FooterLink item={item} className={linkClass} /></li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="mb-2 inline-block border-b-2 border-white pb-1 text-sm font-semibold">Quick Links</h3>
            <ul className={listClass}>
              {footer.quickLinks.map((item, index) => (
                <li key={`${item.href}-${index}`}><FooterLink item={item} className={linkClass} /></li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="mb-2 inline-block border-b-2 border-white pb-1 text-sm font-semibold">Policies</h3>
            <ul className={listClass}>
              {footer.policyLinks.map((item, index) => (
                <li key={`${item.href}-${index}`}><FooterLink item={item} className={linkClass} /></li>
              ))}
            </ul>
          </section>

          <section className="col-span-2 md:col-span-1">
            <h3 className="mb-2 inline-block border-b-2 border-white pb-1 text-sm font-semibold">Contact Us</h3>
            <ul className={listClass}>
              <li className="flex items-start gap-2">
                <FaPhoneAlt className="mt-1 shrink-0" />
                <span>
                  <span className="font-semibold">{contact.customerCareLabel}</span>{' '}
                  <a href={`tel:${contact.customerCarePhone.replace(/[^\d+]/g, '')}`} className={linkClass}>
                    {contact.customerCarePhone}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <FaEnvelope className="mt-1 shrink-0" />
                <span>
                  <span className="font-semibold">{contact.emailLabel}</span>{' '}
                  <a href={`mailto:${contact.email}`} className={linkClass}>{contact.email}</a>
                </span>
              </li>
              <li className="pt-1">
                <span className="font-semibold">
                  {contact.storeLinesLabel} ({contact.storeHours}):
                </span>
              </li>
              {contact.storeLines.map((line, index) => (
                <li key={`${line.label}-${index}`} className="flex items-start gap-2">
                  <FaMapMarkerAlt className="mt-1 shrink-0" />
                  <a href={`tel:${line.phone.replace(/[^\d+]/g, '')}`} className={linkClass}>
                    {line.label}: {line.phone}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-6 border-t border-white/15 pt-3 text-xs text-[#ffeaf5]">
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
