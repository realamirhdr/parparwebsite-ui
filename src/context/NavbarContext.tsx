import { createContext, useContext, useState } from "react"

type NavbarContextType = {
    textColor: string
    setTextColor: (color: string) => void
}

const NavbarContext = createContext<NavbarContextType | null>(null)

export function NavbarProvider({ children }: { children: React.ReactNode }) {
    const [textColor, setTextColor] = useState("black")

    return (
        <NavbarContext.Provider value={{ textColor, setTextColor }}>
            {children}
        </NavbarContext.Provider>
    )
}

export function useNavbar() {
    const context = useContext(NavbarContext)
    if (!context) throw new Error("useNavbar must be used inside NavbarProvider")
    return context
}