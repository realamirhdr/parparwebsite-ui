import HeroSection from "../sections/HeroSection.tsx";
import PortfolioGridSection from "../sections/PortfolioGridSection.tsx";
import {useEffect, useRef, useState} from "react";
import {useLocation} from "react-router-dom";
import {useNavbar} from "../context/NavbarContext.tsx";
import AboutMeSection from "../sections/AboutMeSection.tsx";

export default function Home() {

    const location = useLocation();
    const [ready, setReady] = useState(false);
    const [fadeOut, setFadeOut] = useState(false);  // loader fading state
    const comingFromHome = location.pathname === "/home";

    useEffect(() => {
        if (location.hash) {
            const sectionId = location.hash.replace("#", "");
            const element = document.getElementById(sectionId);

            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({
                        behavior: comingFromHome ? "smooth" : "instant", // 👈 decide here
                        block: "end", // optional: "center" / "end" depending on what you want
                    });
                }, 0);
            }
        }

        // ✅ remove the hash from the URL
        window.history.replaceState(null, "", window.location.pathname);

        setFadeOut(true); // start fade animation

        setTimeout(() => {
            // do your scroll correction here if needed

            setReady(true);
        }, 1000); // wait 1 second
    }, [location]);

    const gridRef = useRef<HTMLDivElement | null>(null)
    const {setTextColor} = useNavbar()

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


    return (
        <>
            {/* 🔹 Loader Overlay */}
            {!ready && (
                <div
                    className={`fixed inset-0 flex items-center justify-center bg-white z-40 transition-opacity duration-500 ${
                        fadeOut ? "opacity-0" : "opacity-100"
                    }`}
                >
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
                </div>
            )}


            {/* 🔹 Background Image that scrolls with page */}
            <div className="absolute top-0 left-0 w-full -z-10">
                <img src="/Home.png" alt={""} className="w-full h-[300vh] object-cover"/>
            </div>

            <main className="w-full h-full flex flex-col snap-y snap-mandatory ">

                <section id="Hero" className="snap-start h-[100vh] w-full flex justify-center">
                    <HeroSection/>
                </section>

                <section id="Portfolios" ref={gridRef} className="snap-start h-[100vh] w-full">
                    <PortfolioGridSection onScaleComplete={(hasScaled) => setPortfolioHasScaled(hasScaled)}/>
                </section>

                <section id="About"
                         className="snap-start h-[100vh] w-full flex flex-row justify-center items-center gap-16">
                    {/*<div className={`bg-white h-[80vh] w-[50vw] flex justify-center items-center`}>*/}
                    <AboutMeSection/>
                    {/*</div>*/}
                </section>

            </main>
        </>


    );
}
