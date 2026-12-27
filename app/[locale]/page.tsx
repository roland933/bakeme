import { setRequestLocale } from "next-intl/server";

import LandingHeader from "../landing/components/landing-header";
import HeroSection from "../landing/components/hero-section";
import FeaturesSection from "../landing/components/features-section";
import MainLayout from "@/components/layout/MainLayout";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;

  setRequestLocale(locale);

  return (
       <MainLayout>
    <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
            <LandingHeader />
            <HeroSection />
            <FeaturesSection />
          </div>
     </MainLayout>
  );
}