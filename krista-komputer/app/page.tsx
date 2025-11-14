import { MessageCircle, Instagram, MapPin } from 'lucide-react';
import ButtonLink from '../components/ButtonLink';

export default function KristaLinktree() {
  const links = [
    {
      href: 'https://wa.me/6289525555570',
      icon: MessageCircle,
      label: 'Hubungi via WhatsApp'
    },
    {
      href: 'https://instagram.com/krista_komputer',
      icon: Instagram,
      label: 'Follow Instagram'
    },
    {
      href: 'https://maps.google.com/?q=Krista+Komputer',
      icon: MapPin,
      label: 'Lokasi Toko'
    }
  ];

  return (
    <div className="min-h-screen w-full bg-white flex flex-col items-center justify-center p-6">
      <div className="flex flex-col items-center space-y-8 w-full max-w-2xl">
        {/* Profile Section */}
        <div className="flex flex-col items-center space-y-4">
          {/* Profile Image */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center overflow-hidden shadow-md">
            <img
              src="/profile.png"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Brand Name */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Krista Komputer
          </h1>
          
          {/* Tagline */}
          <p className="text-sm md:text-base text-gray-600 text-center max-w-md">
            Jasa Servis Laptop & Komputer — Cepat, Aman, Terjangkau
          </p>
        </div>

        {/* Links Section */}
        <div className="flex flex-col items-center space-y-4 w-full pt-4">
          {links.map((link, index) => (
            <ButtonLink
              key={index}
              href={link.href}
              icon={link.icon}
            >
              {link.label}
            </ButtonLink>
          ))}
        </div>

        {/* Footer */}
        <footer className="pt-12 pb-4">
          <p className="text-xs text-gray-500 text-center">
            © 2025 Krista Komputer — All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}