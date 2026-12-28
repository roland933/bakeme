type Props = {
  progress: number;
  isFinishing: boolean;
};

const QuizProgress = ({ progress, isFinishing }: Props) => {
  return (
    <div className="mx-auto flex w-[calc(100%-3rem)] items-center gap-2 sm:w-full sm:max-w-[94%] sm:gap-3">
      <div className="relative mr-5 flex-1 sm:mr-6">
        <div
          className="
            relative h-4 overflow-hidden rounded-full
            border-2 border-[#C58A43]
            bg-gradient-to-b from-[#E8BC7E] via-[#D9A15D] to-[#C68A49]
            p-[2px]
            shadow-[inset_0_2px_4px_rgba(105,65,35,0.25),0_2px_3px_rgba(105,65,35,0.12)]
            sm:h-5
          "
        >
          <div
            className="
              h-full rounded-full
              bg-gradient-to-b from-[#FFE0A0] via-[#F5B94F] to-[#D98227]
              shadow-[inset_0_1px_2px_rgba(255,255,255,0.45)]
              transition-all duration-[2200ms] ease-out
            "
            style={{ width: `${progress}%` }}
          />
        </div>

        <img
          src="/progress.png"
          alt=""
          className={`
            absolute top-1/2 z-20 h-10 w-10 object-contain
            transition-all duration-[2200ms] ease-out
            sm:h-12 sm:w-12
            ${isFinishing ? "snail-pulse" : ""}
          `}
          style={{
            left: `${progress}%`,
            transform: "translate(-50%, -50%)",
          }}
        />
      </div>

      <span
        className="
          flex h-7 min-w-[46px] shrink-0
          items-center justify-center
          rounded-xl border border-[#C58A43]
          bg-gradient-to-b from-[#F9D18B] via-[#EBAE55] to-[#D58A35]
          px-2 text-xs font-extrabold text-[#704326]
          shadow-[0_2px_0_#A96832,0_3px_5px_rgba(105,65,35,0.15)]
          sm:h-8 sm:min-w-[52px] sm:text-sm
        "
      >
        {Math.round(progress)}%
      </span>
    </div>
  );
};

export default QuizProgress;