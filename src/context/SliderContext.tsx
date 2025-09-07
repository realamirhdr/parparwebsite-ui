import {createContext, useContext, useEffect, useState} from "react"

type SliderContextType = {
    value: number
    setValue: (value: number) => void,
}

const SliderContext = createContext<SliderContextType | null>(null)

export function SliderProvider({ children }: { children: React.ReactNode }) {
    const [value, setValue] = useState(50);

    useEffect(() => {
    }, [value])
    return (
        <SliderContext.Provider value={{ value, setValue }}>
            {children}
        </SliderContext.Provider>
    )
}

export function useSlider() {
    const context = useContext(SliderContext)
    if (!context) throw new Error("useSlider must be used inside SliderProvider")
    return context
}