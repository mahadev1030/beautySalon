'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const sections = [
    {
      title: 'Quick Links',
      links: [
        { href: '/', label: 'Home' },
        { href: '/services', label: 'Services' },
        { href: '/gallery', label: 'Gallery' },
        { href: '/about', label: 'About' },
        { href: '/contact', label: 'Contact' },
      ],
    },
    {
      title: 'Services',
      links: [
        { href: '/services#haircuts', label: 'Haircuts & Styling' },
        { href: '/services#makeup', label: 'Makeup' },
        { href: '/services#nails', label: 'Nail Care' },
        { href: '/services#facial', label: 'Facial Treatments' },
        { href: '/services#massage', label: 'Massage' },
      ],
    },
    {
      title: 'Contact Info',
      info: [
        'Beauty Salon',
        '123 Salon Street',
        'Beauty City, BC 12345',
        'Phone: (555) 123-4567',
        'Email: info@beautysalon.com',
      ],
    },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sections.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
              {section.links ? (
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-gray-400 hover:text-pink-400 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="space-y-2">
                  {section.info?.map((item, i) => (
                    <li key={i} className="text-gray-400">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>© {currentYear} Beauty Salon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}