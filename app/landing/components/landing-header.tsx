import Link from "next/link";

import LanguageSwitcher from "./language-switcher";

export default function LandingHeader() {


  return (
    <header className="flex items-center justify-between py-4">
      <Link href="/" className="flex items-center gap-2">
    
          <img src="/logo.png"  className="w-40" />
      </Link>

      <div className="flex items-center gap-4 mr-22">
        
        <LanguageSwitcher />
      </div>
    </header>
  );
}