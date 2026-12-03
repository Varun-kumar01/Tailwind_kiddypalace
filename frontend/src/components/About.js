import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from './Header';
import Footer from './Footer';
import { API_BASE_URL } from './config';

const About = () => {
  const [aboutContent, setAboutContent] = useState('');

  useEffect(() => {
    document.title = 'About Us | Kiddy Palace – Toys, Stationery & Gift Stores in Hyderabad';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = 'Discover Kiddy Palace, West Hyderabad’s trusted neighborhood store for branded toys, school stationery, art supplies, return gifts, and printing services across Narsingi, Nanakramguda, and Nallagandla.';

    axios.get(`${API_BASE_URL}/api/about`)
      .then((response) => setAboutContent(response.data?.content || ''))
      .catch((error) => console.error('Failed to load About page content:', error));
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[28px] bg-white/85 p-6 shadow-soft ring-1 ring-black/5 backdrop-blur-sm sm:p-8 lg:p-10">
          <h1 className="mb-6 text-center text-3xl font-extrabold tracking-tight text-[#222] sm:text-4xl">
            A World of Joy, A World of Wonders
          </h1>
          {aboutContent ? (
            <pre className="whitespace-pre-wrap break-words text-[15px] leading-8 text-[#333] [font-family:inherit] sm:text-base">
              {aboutContent}
            </pre>
          ) : (
          <div className="space-y-6 text-[15px] leading-8 text-[#333] sm:text-base">
            <div>
              <h2 className="mb-2 text-xl font-bold text-[#1b3137]">Welcome to Kiddy Palace</h2>
              <p>
                Founded with a simple mission to bring together quality, creativity, and everyday convenience under one roof, Kiddy Palace is West Hyderabad’s trusted neighborhood destination for toys, school stationery, art and craft materials, party supplies, and customized gifting.
              </p>
              <p className="mt-3">
                Whether you are a parent preparing for a new academic term, a student looking for last-minute science project supplies, or someone searching for the perfect birthday gift, our shelves are curated to spark imagination and support learning at every age—from infants and toddlers to teens and adults.
              </p>
            </div>

            <div>
              <h2 className="mb-3 text-xl font-bold text-[#1b3137]">What We Offer</h2>
              <ul className="list-disc space-y-2 pl-5">
                <li><strong>Branded Toys &amp; Educational Games:</strong> Authorized collections from leading Indian and global names including LEGO, Hot Wheels, Barbie, Mattel, Hasbro, Nerf, Funskool, Skillmatics, and Smartivity.</li>
                <li><strong>Complete School &amp; Office Stationery:</strong> Everyday writing instruments, notebooks, files, and geometry sets from Classmate, DOMS, Apsara, Faber-Castell, Camel, Pilot, Parker, Reynolds, and Casio.</li>
                <li><strong>Art, Craft &amp; School Project Supplies:</strong> Sketch pens, acrylic and watercolor sets, DIY craft kits, chart papers, and hands-on STEM/school project materials.</li>
                <li><strong>Party Decor &amp; Birthday Return Gifts:</strong> Theme-based party supplies, balloons, gift wrapping, and curated return gift hampers for every budget.</li>
                <li><strong>Customized Products &amp; Printing Services:</strong> Personalized school name labels, custom-printed stationery, document printing, and spiral binding available across our stores.</li>
              </ul>
            </div>

            <div>
              <h2 className="mb-2 text-xl font-bold text-[#1b3137]">Three Neighborhood Stores &amp; Fast Delivery</h2>
              <p>
                With physical retail stores in Narsingi (Muppas Road), Nanakramguda (Lansum Etania), and Nallagandla (Aparna Cyberlife), we combine the warmth and reliability of a local store with the convenience of online ordering at kiddypalace.in—backed by fast doorstep delivery across West Hyderabad.
              </p>
            </div>
          </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
