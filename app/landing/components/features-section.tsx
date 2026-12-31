
import { useFeatures } from "../hooks/features";

export default function FeaturesSection() {
  const { features } = useFeatures();

  return (
    <section className="py-6 sm:py-8">
      <div
        className="
          rounded-3xl
          border border-[#D9B58D]/50
          bg-[#EBCBA5]/25
          px-5 py-7
          shadow-[0_4px_16px_rgba(105,65,35,0.04)]
          backdrop-blur-[2px]
          sm:px-8 sm:py-8
        "
      >
        <div className="flex flex-col items-center gap-8 sm:gap-9 lg:flex-row lg:justify-between lg:gap-6">
          {features.map(({ title, imageSrc, description }) => (
            <div
              key={title}
              className="flex w-full max-w-sm flex-col items-center text-center lg:flex-1"
            >

              <div className="mb-2 flex h-14 w-14 shrink-0 items-center justify-center">
                <img
                  src={imageSrc}
                  className="h-full w-full object-contain"
                  alt={title}
                />
              </div>


              <div className="flex h-8 items-center justify-center">
                <h3 className="text-base font-bold text-[#603B29] sm:text-lg">
                  {title}
                </h3>
              </div>


              <p className="
  mt-1.5 flex min-h-[3.75rem] max-w-xs items-start justify-center
  text-sm leading-relaxed text-[#806047]
  sm:min-h-[3.75rem] sm:text-[13px] lg:text-base
">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
