import PantoneSwatch from "../components/PantoneSwatch.tsx";

export default function HeroSection() {
    return (
        <div className="relative w-[80vw] max-w-[600px] aspect-square flex items-center justify-center mt-32">
            <div className="absolute left-1/2 top-1/2 -translate-x-[86%] -translate-y-3/4 rotate-[-15deg] z-10">
                <PantoneSwatch
                    text1="Parimah®"
                    text2=""
                    text3="Fashion"
                    color="#FF69B4"/>
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-[10%] -translate-y-[65%] rotate-[15deg] z-20">
                <PantoneSwatch
                    text1="Omidi®"
                    text2=""
                    text3="Designer"
                    color="#FFD1DC"/>
            </div>
        </div>
    )
}