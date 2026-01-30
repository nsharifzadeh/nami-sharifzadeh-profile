'use client';
import { CodeBracketIcon, SunIcon, Bars3Icon, MoonIcon  } from "@heroicons/react/16/solid";
import NavLinks from "./nav-links";
import { useTheme } from "next-themes"

export default function NavBar() {

  const { theme, setTheme } = useTheme()

  const dark = theme === "dark"

  return (
    <nav className="bg-white dark:bg-gray-800 p-4">
      <div className="container w-full mx-auto flex items-center gap-10">
        <div className="flex items-center">
          <CodeBracketIcon className="dark:text-white h-6 w-6 mr-2" />
          <h3 className="text-gray-900 dark:text-white font-semibold md:text-lg">Nami Sharifzadeh</h3>
        </div>
        <NavLinks/>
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
      <Bars3Icon className="dark:text-white w-6 ml-4 md:hidden" />
    </div>
      </div>
    </nav>
  );
}