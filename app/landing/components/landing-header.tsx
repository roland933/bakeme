
import Link from "next/link";

import LanguageSwitcher from "./language-switcher";

export default function LandingHeader() {
  return (
    <header className="flex items-center justify-between py-4 sm:py-5">
      <Link href="/" className="flex items-center gap-2">
        <img
          src="/logo.png"
          alt="BakeMe"
          className="w-32 sm:w-36 lg:w-40"
        />
      </Link>

    <div className="mr-8 flex items-center sm:mr-12">
        <LanguageSwitcher />
      </div>
    </header>
  );
}
