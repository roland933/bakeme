
import Link from "next/link";

import LanguageSwitcher from "./language-switcher";

export default function LandingHeader() {
  return (
    <header
      className="
        flex flex-col items-center gap-2 py-4
        sm:flex-row sm:justify-between sm:gap-0 sm:py-5
      "
    >
      <div className="order-2 sm:order-1">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="BakeMe"
            className="w-40 sm:w-36 lg:w-50"
          />
        </Link>
      </div>

      <div className="order-1 flex items-center sm:order-2 sm:mr-8 lg:mr-12">
        <LanguageSwitcher />
      </div>
    </header>
  );
}
