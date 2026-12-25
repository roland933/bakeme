
import type { Pastry } from "../types/pastry";

interface PastryCertificateProps {
  pastry: Pastry;
  displayName: string;
  translations: {
    title: string;
    subtitle: string;
    footer: string;
  };
}

const PastryCertificate = ({
  pastry,
  displayName,
  translations,
}: PastryCertificateProps) => {
  return (
    <div
      className="w-[600px] overflow-hidden rounded-[32px] border-2 border-[#E8C9A8] bg-gradient-to-b from-[#FFFCF6] to-[#F8E8D4] p-10 text-center"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      <div className="flex items-center justify-between border-b border-[#E8C9A8] pb-5">
        <span className="text-3xl font-bold text-[#573B2C]">
          BakeMe
        </span>
        <span className="rounded-full bg-[#FFF0E1] px-4 py-2 text-xs font-bold tracking-widest text-[#B8753F]">
          {translations.title}
        </span>
      </div>

      <div className="py-8">
        {displayName && (
          <p className="mb-3 text-xl font-bold uppercase tracking-wider text-[#92745F]">
            {displayName}
          </p>
        )}

        <img
          src={pastry.image}
          alt={pastry.name}
          className="mx-auto h-64 w-64 object-contain"
        />

        <p className="mt-4 text-xl font-bold text-[#B8753F]">
          {pastry.personality}
        </p>

        <h1 className="mt-2 text-5xl font-bold text-[#573B2C]">
          {pastry.name}
        </h1>

        <p className="mx-auto mt-5 max-w-[460px] text-lg leading-relaxed text-[#795B46]">
          {pastry.description}
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {pastry.traits.map((trait) => (
            <span
              key={trait}
              className="rounded-full border border-[#E8C9A8] bg-[#FFF8EE] px-4 py-2 text-sm font-semibold text-[#795B46]"
            >
              {trait}
            </span>
          ))}
        </div>
      </div>

      <div className="border-t border-[#E8C9A8] pt-5">
        <p className="text-xs font-bold tracking-widest text-[#B8753F]">
          {translations.subtitle}
        </p>
        <p className="mt-2 text-sm text-[#92745F]">
          {translations.footer}
        </p>
      </div>
    </div>
  );
};

export default PastryCertificate;
