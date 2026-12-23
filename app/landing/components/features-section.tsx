
import {  useFeatures } from  "../hooks/features"


export default function FeaturesSection() {
  const {features} = useFeatures()
  return (
   <section className="border-t border-[#E9DCCB] py-8">
      <div className="grid gap-10 sm:grid-cols-3">
        {features.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex flex-col items-center text-center">
            <div className="mb-3 flex size-14 items-center justify-center rounded-2xl bg-[#F1E2CE] text-amber-800">
              <Icon className="size-7" />
            </div>

            <h3 className="font-bold text-[#68432F] text-xl">{title}</h3>

            <p className="mt-2 max-w-xs text-md leading-relaxed text-[#947A65]">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
