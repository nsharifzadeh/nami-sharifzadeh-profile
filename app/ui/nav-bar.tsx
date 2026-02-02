'use client';
import { CodeBracketIcon, SunIcon, Bars3Icon, MoonIcon } from "@heroicons/react/16/solid";
import NavLinks from "./nav-links";
import { useTheme } from "next-themes"
import { useState, useLayoutEffect } from "react";
import MobileNav from "./mobile-nav";
import { useRouter } from 'next/navigation'

export default function NavBar() {

  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useLayoutEffect(() => {
    setMounted(true);
  }, []);


  if (!mounted) return null; // 👈 key line

  const dark = theme === "dark"

  return (
    <nav className="bg-background text-foreground muted:bg-muted muted:text-muted-fg accent:bg-accent accent:text-accent-fg p-4">
      <div className="container w-full mx-auto flex items-center gap-10">
        <div onClick={() => router.push('/')} className="flex items-center cursor-pointer">
          <CodeBracketIcon className="h-6 w-6 mr-2" />
          <h3 className="font-semibold md:text-lg">Nami Sharifzadeh</h3>
        </div>
        <NavLinks />
        <div className="grow" />
        <div className="flex items-center gap-4">
          {dark ? (
            <SunIcon
              onClick={() => setTheme("light")}
              className="text-yellow-400 hover:text-yellow-300 cursor-pointer w-6"
            />
          ) : (
            <MoonIcon
              onClick={() => setTheme("dark")}
              className="text-gray-700 hover:text-gray-900 cursor-pointer w-6"
            />
          )}
        </div>
        <MobileNav />
      </div>
    </nav>

  );
}