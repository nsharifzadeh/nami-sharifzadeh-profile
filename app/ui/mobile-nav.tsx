import { useState } from 'react';
import { X, Menu } from 'lucide-react';
import Link from 'next/link';

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: 'About', href: '/about' },
    { name: 'Certificates', href: '/certificates' },
    { name: 'Contact', href: '/contact' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleMenu}
        className="z-50 p-2 rounded-lg dark:bg-red-500 md:hidden cursor-pointer"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-gray-800" />
        ) : (
          <Menu className="w-6 h-6 text-gray-800" />
        )}
      </button>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black transition-opacity duration-300 z-40 md:hidden ${isOpen ? 'opacity-50 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        onClick={toggleMenu}
      />

      {/* Mobile Menu */}
      <nav
        className={`fixed top-0 right-0 h-full w-64 bg-background text-foreground shadow-2xl z-40 transform transition-transform duration-300 ease-in-out md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex flex-col h-full pt-20 px-6">
          {menuItems.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={toggleMenu}
              className="ml-6 flex items-center gap-2 font-medium
  text-foreground
  hover:bg-accent/10 hover:text-accent
  data-[active]:bg-accent/20 data-[active]:text-accent
  data-[active]:font-medium
  rounded-md px-3 py-1.5
  transition-colors"
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}