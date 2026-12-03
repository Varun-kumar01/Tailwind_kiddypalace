import React, { useEffect, useState } from 'react';
import Header from './Header';
import Footer from './Footer';

const setSeo = (title, description) => {
  document.title = title;
  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
  }
  meta.content = description;
};

const Page = ({ title, children, intro = null }) => (
  <div className="flex min-h-screen flex-col bg-[#f8f5ee] text-[#1b3137]">
    <Header />
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <article className="rounded-[28px] border border-[#e8e1d5] bg-white p-6 shadow-[0_18px_50px_rgba(27,49,55,0.08)] sm:p-8 lg:p-10">
        <h1 className="mb-5 text-center text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        {intro ? <p className="mb-8 text-center text-base leading-8 text-slate-600">{intro}</p> : null}
        <div className="space-y-7 text-[15px] leading-7 text-slate-700 sm:text-base">{children}</div>
      </article>
    </main>
    <Footer />
  </div>
);

const Section = ({ title, children }) => (
  <section>
    {title ? <h2 className="mb-3 text-xl font-bold text-[#1b3137]">{title}</h2> : null}
    {children}
  </section>
);

export const FAQs = () => {
  const [open, setOpen] = useState(0);
  useEffect(() => {
    setSeo(
      'FAQs | Kiddy Palace Online & Store Shopping Help',
      'Find answers about Kiddy Palace’s delivery in Hyderabad, in-store pickup, customized labels, bulk return gifts, and return policies.'
    );
  }, []);

  const faqs = [
    ['Which areas are covered under your delivery promise?', 'We offer doorstep delivery across key West Hyderabad neighborhoods including Narsingi, Kokapet, Puppalaguda, Manchirevula, Gandipet, Nanakramguda, Financial District, Gachibowli, Khajaguda, Manikonda, Nallagandla, Tellapur, Gopanpally, and Lingampally.'],
    ['What is the cutoff time for same-day dispatch?', 'Orders placed before 5:00 PM are dispatched the same day from your nearest Kiddy Palace branch. Orders placed after 5:00 PM are delivered the following day.'],
    ['Is there a free delivery threshold?', 'Yes. Enjoy free doorstep delivery on all orders above ₹499. A nominal ₹40 delivery fee applies to orders below ₹499.'],
    ['Can I order online and pick up my items at a store?', 'Yes. Select In-Store Pickup at checkout or message your preferred branch on WhatsApp (Narsingi, Nanakramguda, or Nallagandla) so we can pack your order before you arrive.'],
    ['Are all toys and stationery items genuine?', 'Yes. Every item sold online and in our stores is sourced directly from authorized brand distributors and verified manufacturers.'],
    ['How do I place an order for customized school labels or personalized gifts?', 'Browse our Customized Products section or connect directly with our team on WhatsApp at +91 70750 04435 with your child’s name, theme preference, and quantity. We share a digital proof for approval before printing.'],
    ['Do you offer discounts on birthday return gifts or corporate/school bulk orders?', 'Absolutely. We offer special slab pricing and gift-wrapping support for bulk orders of 15 or more units. Use our Corporate & Bulk Purchasing page or call/WhatsApp us for a custom quote.'],
    ['What payment methods do you accept?', 'We accept UPI (Google Pay, PhonePe, Paytm), credit/debit cards, net banking, and cash or UPI on store pickup.'],
    ['What if I receive a damaged or incorrect item?', 'Please notify us within 24 hours of delivery with a photo of the item and invoice on WhatsApp (+91 70750 04435) or email (kiddypalace.ind@gmail.com). We will arrange a prompt replacement or refund.'],
  ];

  return (
    <Page title="Frequently Asked Questions (FAQs)">
      <Section title="Orders & Local Delivery">
        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200">
          {faqs.map(([question, answer], index) => (
            <div key={question}>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold"
                onClick={() => setOpen(open === index ? -1 : index)}
                aria-expanded={open === index}
              >
                {question}<span className="text-[#f01c71]">{open === index ? '−' : '+'}</span>
              </button>
              {open === index ? <p className="px-5 pb-5">{answer}</p> : null}
            </div>
          ))}
        </div>
      </Section>
    </Page>
  );
};

export const ShippingPolicy = () => {
  useEffect(() => setSeo('Shipping Policy | Kiddy Palace', 'Shipping, delivery coverage, charges, cutoff times, and in-store pickup terms for Kiddy Palace in West Hyderabad.'));
  return (
    <Page title="Shipping & Delivery Policy">
      <Section title="Local Delivery Coverage">
        <p>Kiddy Palace delivers directly from our Narsingi, Nanakramguda, and Nallagandla stores to residential communities and offices across West Hyderabad (pincodes 500089, 500075, 500032, 500019, 500046, and surrounding areas).</p>
      </Section>
      <Section title="Delivery Timeline">
        <p>Standard orders are delivered within 24 hours of order confirmation. Orders placed before 5:00 PM are prioritized for same-day delivery.</p>
      </Section>
      <Section title="Shipping Charges">
        <ul className="list-disc space-y-2 pl-5">
          <li>Orders ₹499 and above: <strong>Free delivery</strong></li>
          <li>Orders below ₹499: Flat ₹40 local delivery fee</li>
        </ul>
      </Section>
      <Section title="In-Store Pickup">
        <p>Pickup is always free across all three branches:</p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>Narsingi, Muppas Road — 9:00 AM to 10:00 PM</li>
          <li>Nanakramguda, Lansum Etania — 9:00 AM to 9:00 PM</li>
          <li>Nallagandla, Aparna Cyberlife — 10:00 AM to 9:00 PM</li>
        </ul>
      </Section>
      <Section title="Customized Orders">
        <p>Personalized school labels, custom-printed items, and large bulk gift hampers typically require 24 to 48 hours for production after design approval before dispatch.</p>
      </Section>
    </Page>
  );
};

export const RefundPolicy = () => {
  useEffect(() => setSeo('Refund, Exchange & Cancellation Policy | Kiddy Palace', 'Order cancellation, returns, exchanges, damaged-item support, and refund timelines at Kiddy Palace.'));
  return (
    <Page title="Refund, Exchange & Cancellation Policy">
      <Section title="Order Cancellations">
        <p>You may cancel your order free of charge anytime before it is dispatched from our store by calling or messaging +91 70750 04435. Once dispatched, standard return/exchange rules apply. Customized or personalized products cannot be canceled once printing has begun.</p>
      </Section>
      <Section title="Returns & Exchanges">
        <p>We accept returns or exchanges within 7 days of purchase/delivery for unused, unopened items in their original sealed packaging accompanied by the original Kiddy Palace invoice.</p>
      </Section>
      <Section title="Non-Returnable Items">
        <p>Opened art supplies (paints, markers, glue), used stationery, seasonal party balloons or decorations once opened, button cells/batteries, and customized or printed products are not returnable unless received damaged or defective.</p>
      </Section>
      <Section title="Damaged or Defective Products">
        <p>If an item arrives damaged, incomplete, or defective, please contact us within 24 hours of receipt with unboxing photos or video. We will replace the item at no extra cost or issue a full refund.</p>
      </Section>
      <Section title="Refund Timeline">
        <p>Approved refunds are processed back to your original payment method within 5 to 7 business days, or issued immediately as store credit or UPI transfer for in-store returns.</p>
      </Section>
    </Page>
  );
};

export const BulkOrders = () => {
  useEffect(() => setSeo('Corporate & Bulk Stationery, Toys & Return Gifts in Hyderabad | Kiddy Palace', 'Order bulk school stationery, birthday return gifts, corporate hampers, and office supplies in Hyderabad with wholesale pricing, GST invoicing, and custom branding.'));
  return (
    <Page title="Corporate, School & Bulk Purchasing" intro="Whether you are planning a child’s birthday party, organizing a school annual day, or procuring everyday stationery for your office, Kiddy Palace offers dedicated bulk fulfillment with competitive volume pricing, GST-compliant invoicing, and dependable local delivery across Hyderabad.">
      <Section title="Who We Serve">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Birthday Parties & Community Events:</strong> Themed stationery kits, art sets, board games, and curated return gift hampers.</li>
          <li><strong>Schools, Preschools & Activity Centers:</strong> Term-wise notebook bundles, art and craft supplies, educational toys, Montessori/STEM kits, and classroom stationery.</li>
          <li><strong>Corporates & Offices:</strong> Office stationery, festive gifting hampers, and employee family event kits.</li>
          <li><strong>Apartment & Gated Community Associations:</strong> Supplies for summer camps, drawing competitions, festivals, and children’s workshops.</li>
        </ul>
      </Section>
      <Section title="Why Partner with Kiddy Palace?">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Attractive slab discounts:</strong> Special wholesale pricing on orders of 15 units or more.</li>
          <li><strong>100% genuine brands:</strong> Direct sourcing across leading toy and stationery brands.</li>
          <li><strong>Custom branding:</strong> Personalized name tags, custom-printed labels, and gift packaging.</li>
          <li><strong>GST tax invoices:</strong> Valid B2B invoices for corporate and institutional orders.</li>
          <li><strong>Fast local fulfillment:</strong> Direct dispatch from Narsingi, Nanakramguda, and Nallagandla.</li>
        </ul>
      </Section>
      <Section title="Request a Bulk Quote">
        <p>Share your item list, required quantity, target budget per unit, and delivery date with our bulk desk:</p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>Phone / WhatsApp: <a className="font-bold text-[#c20d20]" href="tel:+917075004435">+91 70750 04435</a></li>
          <li>Email: <a className="font-bold text-[#c20d20]" href="mailto:kiddypalace.ind@gmail.com">kiddypalace.ind@gmail.com</a></li>
        </ul>
      </Section>
    </Page>
  );
};

export const TermsAndConditions = () => {
  useEffect(() => setSeo('Terms & Conditions | Kiddy Palace (kiddypalace.in)', 'Read the Terms & Conditions governing online shopping, pricing, customized orders, payments, and store policies on kiddypalace.in.'));
  const terms = [
    ['1. Eligibility & Account Responsibility', 'You must be at least 18 years old—or shopping under the supervision of a parent or legal guardian—to place an order. You are responsible for maintaining account confidentiality and providing accurate delivery and contact details.'],
    ['2. Product Information, Pricing & Availability', 'All prices are in Indian Rupees (INR) and include applicable GST unless stated otherwise. Packaging, colors, or character designs may vary due to manufacturer updates. Orders are subject to stock availability; unavailable items will receive a substitute option or full refund. We may correct pricing errors and cancel affected orders before dispatch.'],
    ['3. Promotional Offers & Discounts', 'Promotional sales apply only to select SKUs while stocks last and cannot be combined with other coupon codes or bulk discounts unless explicitly stated.'],
    ['4. Customized & Printed Products', 'Customers are responsible for verifying names, spelling, and design proofs before approving production. Approved, printed products cannot be modified, canceled, or returned unless a printing defect is our responsibility.'],
    ['5. Delivery & Risk of Loss', 'Delivery timelines are estimates and may be affected by weather, traffic, or public holidays. Once an order is delivered to the specified address and confirmed, risk of loss or damage passes to the customer.'],
    ['6. Intellectual Property', 'Kiddy Palace logos, branding, custom graphics, and site text belong to Kiddy Palace. Third-party brand names and trademarks belong to their respective owners and identify genuine products sold by us.'],
    ['7. Governing Law & Jurisdiction', 'These Terms & Conditions are governed by the laws of India. Disputes arising from transactions with Kiddy Palace are subject to the exclusive jurisdiction of courts in Hyderabad, Telangana.'],
  ];
  return (
    <Page title="Terms & Conditions" intro="Effective Date: November 2026">
      {terms.map(([title, text]) => <Section key={title} title={title}><p>{text}</p></Section>)}
    </Page>
  );
};

export const PrivacyPolicy = () => {
  useEffect(() => setSeo('Privacy Policy | Kiddy Palace (kiddypalace.in)', 'Learn how Kiddy Palace collects, uses, and protects your personal information when you browse or shop on kiddypalace.in.'));
  return (
    <Page title="Privacy Policy" intro="Effective Date: November 2026">
      <Section title="1. Information We Collect">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Order & Contact Details:</strong> Name, phone number, email address, billing/shipping address, and pin code.</li>
          <li><strong>Customization Details:</strong> Names, grade or section details, and artwork submitted for personalized labels or stationery.</li>
          <li><strong>Payment Information:</strong> Payments are processed through secure third-party gateways. We do not store full card numbers, CVV, or UPI PINs.</li>
          <li><strong>Technical & Usage Data:</strong> Browser, device, IP address, and cookies used for carts and site performance.</li>
        </ul>
      </Section>
      <Section title="2. How We Use Your Information">
        <p>We use collected information to process, pack, and deliver orders; send confirmations, dispatch updates, and GST invoices; fulfill printing requests; provide customer support; and improve our catalog and store inventory.</p>
      </Section>
      <Section title="3. Sharing of Information">
        <p>We do not sell, rent, or trade personal information. We share necessary details only with trusted payment, delivery, and communication partners needed to fulfill an order.</p>
      </Section>
      <Section title="4. Data Security & Retention">
        <p>We implement reasonable technical and organizational safeguards to protect personal data. Order and invoice records are retained as required under Indian tax and GST accounting regulations.</p>
      </Section>
      <Section title="5. Your Rights & Contact">
        <p>You may request to review, update, or delete account information by emailing <a className="font-bold text-[#c20d20]" href="mailto:kiddypalace.ind@gmail.com">kiddypalace.ind@gmail.com</a> or calling <a className="font-bold text-[#c20d20]" href="tel:+917075004435">+91 70750 04435</a>.</p>
      </Section>
    </Page>
  );
};

export const Disclaimer = () => {
  useEffect(() => setSeo('Disclaimer | Kiddy Palace (kiddypalace.in)', 'Product safety, age-appropriateness, and general website disclaimer for Kiddy Palace.'));
  return (
    <Page title="Disclaimer">
      <Section title="General Information">
        <p>Product descriptions, images, and specifications on kiddypalace.in are provided in good faith for shopping convenience. Manufacturers periodically update packaging, colors, and accessory assortments without prior notice.</p>
      </Section>
      <Section title="Child Safety & Age Guidelines">
        <p>Toys, art supplies, and craft kits carry manufacturer-recommended age labels. Items containing small parts, magnets, or button batteries pose a choking or ingestion hazard and are not suitable for children under 3 years of age. Adult supervision is advised during play and craft activities.</p>
      </Section>
      <Section title="Third-Party Links">
        <p>Our website may contain links to external services such as Google Maps or WhatsApp for store navigation and customer support. Kiddy Palace is not responsible for external content or privacy practices.</p>
      </Section>
    </Page>
  );
};
