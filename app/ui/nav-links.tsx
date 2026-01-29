'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const links = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]
export default function NavLinks(){
  const pathName = usePathname()
    return (
    <div className="hidden md:flex md:flex-end">
      {links.map((link) => {
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`ml-6 flex items-center gap-2 text-gray-900 dark:text-white font-medium hover:text-blue-500 dark:hover:text-blue-400 ${
              pathName === link.href ? 'text-blue-500 dark:text-blue-400' : ''
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  )
}