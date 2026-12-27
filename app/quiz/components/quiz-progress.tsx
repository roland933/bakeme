type Props = {
  progress: number;
  isFinishing: boolean;
};

const QuizProgress = ({ progress, isFinishing }: Props) => {
  return (
    <div className="mx-auto flex w-full max-w-[94%] items-center gap-3">
      <div className="relative mr-6 flex-1">
      
        <div
          className="
            relative h-5 overflow-hidden rounded-full
            border-2 border-[#C58A43]
            bg-gradient-to-b from-[#E8BC7E] via-[#D9A15D] to-[#C68A49]
            p-[2px]
            shadow-[inset_0_2px_4px_rgba(105,65,35,0.25),0_2px_3px_rgba(105,65,35,0.12)]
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
          className={`absolute top-1/2 z-20 h-12 w-12 object-contain transition-all duration-[2200ms] ease-out ${
            isFinishing ? "snail-pulse" : ""
          }`}
          style={{
            left: `${progress}%`,
            transform: "translate(-50%, -50%)",
          }}
        />
      </div>

     
      <span
        className="
          flex h-8 min-w-[52px] shrink-0
          items-center justify-center
          rounded-xl
          border border-[#C58A43]
          bg-gradient-to-b from-[#F9D18B] via-[#EBAE55] to-[#D58A35]
          px-2
          text-sm font-extrabold text-[#704326]
          shadow-[0_2px_0_#A96832,0_3px_5px_rgba(105,65,35,0.15)]
        "
      >
        {Math.round(progress)}%
      </span>
    </div>
  );
};

export default QuizProgress;