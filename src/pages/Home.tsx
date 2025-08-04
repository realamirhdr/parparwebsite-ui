import HeroSection from "../sections/HeroSection.tsx";
import PortfolioGridSection from "../sections/PortfolioGridSection.tsx";
import {useEffect} from "react";
import {useLocation} from "react-router-dom";

export default function Home() {

    const location = useLocation();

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

                <section id="Portfolios" className="snap-start h-[100vh] w-full">
                    <PortfolioGridSection/>
                </section>

                <section id="About" className="snap-start h-[100vh] w-full flex justify-center items-center">
                    <div className={`bg-white h-[80vh] w-[50vw] flex justify-center items-center`}>
                        This is where my CV goes
                    </div>
                </section>

            </main>
        </>


    );
}
