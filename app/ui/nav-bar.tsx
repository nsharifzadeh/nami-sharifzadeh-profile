import { CodeBracketIcon, LightBulbIcon } from "@heroicons/react/16/solid";
export default function NavBar() {
  return (
    <nav className="bg-white dark:bg-gray-800 p-4">
      <div className="container mx-auto flex items-center">
        <CodeBracketIcon className="dark:text-white h-6 w-6 mr-2" />
        <h3 className="text-gray-900 dark:text-white font-semibold text-lg">Nami Sharifzadeh</h3>
        <buttton>
           <LightBulbIcon className="dark:text-white w-6 ml-auto"/>
        </buttton>
       
      </div>
    </nav>
  );
}