type Props = {
    isPlaying: boolean,
    onClick: () => void
}

const QuizHeader = ({ isPlaying, onClick }: Props) => {

    return (
        <header className="relative flex items-center justify-center mt-5">
            <img src="/logo.png" className="w-50" alt="BakeMe" />

            <button
                type="button"
                onClick={onClick}
                aria-label={isPlaying ? "Zene szüneteltetése" : "Zene indítása"}
                className="mr-2 cursor-pointer absolute right-0 flex  items-center justify-center transition-all hover:scale-105 hover:brightness-105"
            >
                <img src={`/icons/${isPlaying ? 'pause' : 'play'}.png`} className="object-contain h-16 w-16" />
            </button>
        </header>
    )


}

export default QuizHeader