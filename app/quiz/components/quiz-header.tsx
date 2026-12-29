import HeaderActionButton from "@/components/shared/header-action-button";
  import { useRouter } from "@/i18n/navigation";
type Props = {
    isPlaying: boolean;
    onClick: () => void;
};

const QuizHeader = ({ isPlaying, onClick }: Props) => {
    const router = useRouter();
    return (
        <header className="
      relative mt-3 flex items-center justify-start px-4
      sm:mt-5 sm:justify-center sm:px-0
    ">
            <img
                src="/logo.png"
                className="w-36 sm:w-50"
                alt="BakeMe"
            />

    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center sm:static sm:ml-auto gap-2 sm:mr-5 mr-2 sm:translate-y-0">

            <HeaderActionButton 
                onClick={onClick}
                aria-label={isPlaying ? "Zene szüneteltetése" : "Zene indítása"}
                icon={isPlaying ? "pause" : "play"} />

            <HeaderActionButton 
                onClick={() => router.push("/")}
                aria-label={"exit"}
                icon="exit" />

    </div>
        </header>
    );
};

export default QuizHeader;