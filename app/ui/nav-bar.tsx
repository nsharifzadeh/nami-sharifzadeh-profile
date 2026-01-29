import { CodeBracketIcon, LightBulbIcon, Bars3Icon  } from "@heroicons/react/16/solid";
import NavLinks from "./nav-links";
export default function NavBar() {
  return (
    <nav className="bg-white dark:bg-gray-800 p-4">
      <div className="container w-full mx-auto flex items-center gap-10">
        <div className="flex items-center">
          <CodeBracketIcon className="dark:text-white h-6 w-6 mr-2" />
          <h3 className="text-gray-900 dark:text-white font-semibold text-lg">Nami Sharifzadeh</h3>
        </div>
        <NavLinks/>
        <div className="grow" />
        <div className="flex items-center gap-4">
          <LightBulbIcon className="dark:text-white w-6"/>
          <Bars3Icon className="dark:text-white w-6 ml-4 md:hidden"/>
        </div>
        
      </div>
    </nav>
  );
}