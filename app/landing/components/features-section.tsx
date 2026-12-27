import { useFeatures } from "../hooks/features";

export default function FeaturesSection() {
  const { features } = useFeatures();

  return (
    <section className="py-8">
   <div className="rounded-3xl border border-[#D9B58D]/50 bg-[#EBCBA5]/25 px-5 py-8 shadow-[0_4px_16px_rgba(105,65,35,0.04)] backdrop-blur-[2px] sm:px-8">
        <div className="grid gap-10 sm:grid-cols-3">
          {features.map(({ title, imageSrc, description }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-3 flex size-14 items-center justify-center">
                <img
                  src={imageSrc}
                  className="size-full object-contain"
                  alt={title}
                />
              </div>

              <h3 className="text-xl font-bold text-[#603B29]">
                {title}
              </h3>

              <p className="mt-2 max-w-xs text-base leading-relaxed text-[#806047]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}