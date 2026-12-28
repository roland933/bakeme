type Props = {
  isPlaying: boolean;
  onClick: () => void;
};

const QuizHeader = ({ isPlaying, onClick }: Props) => {
  return (
    <header className="
      relative mt-3 flex items-center justify-start gap-3 px-4
      sm:mt-5 sm:justify-center sm:px-0
    ">
      <img
        src="/logo.png"
        className="w-36 sm:w-50"
        alt="BakeMe"
      />

      <button
        type="button"
        onClick={onClick}
        aria-label={isPlaying ? "Zene szüneteltetése" : "Zene indítása"}
        className="
          ml-2 flex shrink-0 items-center justify-center
          cursor-pointer transition-all
          hover:scale-105 hover:brightness-105
          sm:absolute sm:right-0 sm:ml-0 sm:mr-2
        "
      >
        <img
          src={`/icons/${isPlaying ? "pause" : "play"}.png`}
          className="h-11 w-11 object-contain sm:h-16 sm:w-16"
          alt=""
        />
      </button>
    </header>
  );
};

export default QuizHeader;