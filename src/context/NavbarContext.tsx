import { createContext, useContext, useState } from "react"

type NavbarContextType = {
    textColor: string
    setTextColor: (color: string) => void,
    hideOnScroll: boolean;
    setHideOnScroll: (val: boolean) => void;
}

const NavbarContext = createContext<NavbarContextType | null>(null)

export function NavbarProvider({ children }: { children: React.ReactNode }) {
    const [textColor, setTextColor] = useState("black")
    const [hideOnScroll, setHideOnScroll] = useState(false);
    return (
        <NavbarContext.Provider value={{ textColor, setTextColor, hideOnScroll, setHideOnScroll }}>
            {children}
        </NavbarContext.Provider>
    )
}

export function useNavbar() {
    const context = useContext(NavbarContext)
    if (!context) throw new Error("useNavbar must be used inside NavbarProvider")
    return context
}