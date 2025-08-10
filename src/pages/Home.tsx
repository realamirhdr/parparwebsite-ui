import HeroSection from "../sections/HeroSection.tsx";
import PortfolioGridSection from "../sections/PortfolioGridSection.tsx";
import {useEffect, useRef, useState} from "react";
import {useLocation} from "react-router-dom";
import {useNavbar} from "../context/NavbarContext.tsx";
import AboutMeSection from "../sections/AboutMeSection.tsx";

export default function Home() {

    const location = useLocation();

    const gridRef = useRef<HTMLDivElement | null>(null)
    const { setTextColor } = useNavbar()

    const [portfolioHasScaled, setPortfolioHasScaled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            const section = gridRef.current
            if (!section) return

            const rect = section.getBoundingClientRect()
            const windowHeight = window.innerHeight

            // ratio = visible part of element / total height
            const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0)
            const ratio = visibleHeight > 0 ? visibleHeight / rect.height : 0

            console.log("Scroll event | ratio:", ratio, "Scaled:", portfolioHasScaled)

            if (portfolioHasScaled && ratio > 0.2) {
                setTextColor("white")
            } else {
                setTextColor("black")
            }
        }

        window.addEventListener("scroll", handleScroll)
        handleScroll() // run once on mount

        return () => window.removeEventListener("scroll", handleScroll)
    }, [portfolioHasScaled, setTextColor])
    useEffect(() => {
        if (location.hash) {
            const sectionId = location.hash.replace("#", "");
            const element = document.getElementById(sectionId);

            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: "smooth" });
                }, 100)
            }
        }
    }, [location]);

    return (
        <>
            {/* 🔹 Background Image that scrolls with page */}
            <div className="absolute top-0 left-0 w-full -z-10">
                <img src="/Home.png" className="w-full h-[300vh] object-cover"/>
            </div>

            <main className="w-full h-full flex flex-col snap-y snap-mandatory ">

                <section id="Home" className="snap-start h-[100vh] w-full flex justify-center">
                    <HeroSection/>
                </section>

                <section id="Portfolios"  ref={gridRef} className="snap-start h-[100vh] w-full">
                    <PortfolioGridSection onScaleComplete={(hasScaled) => setPortfolioHasScaled(hasScaled)}/>
                </section>

                <section id="About" className="snap-start h-[100vh] w-full flex flex-row justify-center items-center gap-16">
                    {/*<div className={`bg-white h-[80vh] w-[50vw] flex justify-center items-center`}>*/}
                        <AboutMeSection/>
                    {/*</div>*/}
                </section>

            </main>
        </>


    );
}
