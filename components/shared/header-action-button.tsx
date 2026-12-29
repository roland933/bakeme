
import Image from "next/image";

interface HeaderActionButtonProps {
  icon: string;
  ariaLabel?: string;
  onClick: () => void;
}

const HeaderActionButton = ({
  icon,
  ariaLabel,
  onClick,
}: HeaderActionButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="
       flex shrink-0 items-center justify-center
  cursor-pointer transition-all
  hover:scale-105 hover:brightness-105 
      "
    >
      <Image
        src={`/icons/${icon}.png`}
        width={64}
        height={64}
        className="h-8 w-8 object-contain sm:h-10 sm:w-10"
        alt=""
      />
    </button>
  );
};

export default HeaderActionButton;
