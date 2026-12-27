import { ReactNode } from "react"

type Props = {
    children:ReactNode,
    className?:string
}

const MainLayout = ({ children,className }:Props) => {

    return (
        <main
            className="
            min-h-screen
                bg-[#FFF8EE]
                bg-[url('/background2.png')]
                bg-center
                bg-no-repeat
                bg-fixed
                bg-[length:100%_auto]
            
  "
        >

            {children}

        </main>
    )

}


export default MainLayout