import {useNavbar} from "../context/NavbarContext.tsx";
import {useCallback, useEffect, useRef, useState} from "react";
import {getPortfolioById, type Portfolio} from "../services/PortfolioService.ts";
import {getQueryParams} from "../../utils/StringUtils.ts";
import SocialsSidebar from "../components/SocialsSidebar.tsx";

export default function Portfolio() {

    const [portfolio, setPortfolio] = useState<Portfolio>();
    const [pageNumber, setPageNumber] = useState(1);
    const {setTextColor, setHideOnScroll} = useNavbar();
    const observer = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        observer.current = new IntersectionObserver(
            (entries) => {
                let maxRatio = 0;
                let currentIndex: number | null = null;

                entries.forEach((entry) => {
                    if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
                        maxRatio = entry.intersectionRatio;
                        currentIndex = Number(entry.target.getAttribute("data-index"));
                    }
                });

                if (currentIndex !== null) {
                    setPageNumber(currentIndex + 1);
                }
            },
            { threshold: 0.65 }
        );

        const sections = document.querySelectorAll("section[data-index]");
        sections.forEach((section) => observer.current?.observe(section));

        return () => observer.current?.disconnect();
    }, []);
    const setRefs = useCallback((node: HTMLElement | null) => {
        if (node) {
            observer.current?.observe(node);
        }
    }, []);

    useEffect(() => {
        setTextColor("white");
        setHideOnScroll(true);   // enable on mount
        return () => setHideOnScroll(false); // disable when leaving
    }, [setTextColor, setHideOnScroll]);

    useEffect(() => {
        var params = getQueryParams();
        var id = params.portfolioid;

        getPortfolioById(id)
            .then((data) => setPortfolio(data))
    }, []);

    return (
        <>
            <div className="relative min-h-screen smooth">
                <div className="fixed inset-0">
                    <div
                        className="absolute inset-0 bg-[#e6c9c1]"
                        style={{
                            backgroundImage: `url("/low-contrast-linen.png")`,
                        }}
                    />
                </div>

                {/* Black box fixed and above everything */}
                <div
                    className="fixed bottom-0 left-[25vw] w-[3vw] aspect-square z-[9999] flex justify-center items-center">
                    <div key={pageNumber} className="animate-fade"> {pageNumber} </div>
                </div>

                {/* Black box fixed and above everything */}
                <div className="fixed bottom-32 h-[20vh] w-[1.5vw] ml-2 z-[9999] flex justify-center items-center">
                    <SocialsSidebar/>
                </div>

                <div
                    className={`absolute flex items-center justify-center left-1/2 -translate-x-1/2 mt-16 shadow-2xl scroll-smooth z-10 w-[50wv]`}
                >
                    <div className="w-full flex flex-col justify-center items-center gap-2">
                        {portfolio?.images.map((it, index) => (
                            <img
                                key={index}
                                ref={setRefs} // 👈 track each image
                                data-index={index}
                                src={`https://localhost:7113/${it.imageUrl}`}
                                alt={`Image ${index + 1}`}
                                className="w-full"
                            />
                        ))}
                    </div>
                </div>
            </div>

        </>
    )

}