'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const links = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/certificates', label: 'Certificates' },
  { href: '/contact', label: 'Contact' },
]
export default function NavLinks() {
  const pathname = usePathname()
  return (
    <div className="hidden md:flex gap-6">
      {links.map((link) => {
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`
  ml-6 flex items-center gap-2 font-medium
  text-foreground
  hover:bg-accent/10 hover:text-accent
  data-[active]:bg-accent/20 data-[active]:text-accent
  data-[active]:font-medium
  rounded-md px-3 py-1.5
  transition-colors
`}
            data-active={pathname === link.href ? "true" : undefined}  // Radix/shadcn-style data attribute
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  )
}