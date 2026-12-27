import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

const MainLayout = ({ children, className }: Props) => {
  return (
    <main
      className={`
        relative isolate min-h-screen
        bg-[#FFF0DA]
        bg-[url('/background2.png')]
        bg-cover
        bg-center
        bg-no-repeat
        bg-fixed
        ${className ?? ""}
      `}
    >
      {children}
    </main>
  );
};

export default MainLayout;