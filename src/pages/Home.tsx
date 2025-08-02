import HeroSection from "../sections/HeroSection.tsx";
import PortfolioGridSection from "../sections/PortfolioGridSection.tsx";

export default function Home() {

    return (
        <>
            {/* 🔹 Background Image that scrolls with page */}
            <div className="absolute top-0 left-0 w-full -z-10">
                <img src="/Home.png" className="w-full h-[300vh] object-cover" />
            </div>

            <main className="w-full h-full flex flex-col snap-y snap-mandatory ">

                <section className="snap-start h-[100vh] w-full flex justify-center">
                    <HeroSection/>
                </section>

                <section className="snap-start h-[100vh] w-full">
                    <PortfolioGridSection/>
                </section>

                <section className="snap-start h-[100vh] w-full flex justify-center items-center">
                    <div className={`bg-white h-[80vh] w-[50vw] flex justify-center items-center`}>
                        This is where my CV goes
                    </div>
                </section>

            </main>
        </>


    );
}
