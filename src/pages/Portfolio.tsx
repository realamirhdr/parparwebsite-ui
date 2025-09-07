import {useNavbar} from "../context/NavbarContext.tsx";
import {useEffect, useState} from "react";
import {getPortfolioById, type Portfolio} from "../services/PortfolioService.ts";
import {getQueryParams} from "../../utils/StringUtils.ts";
import Slider from "../components/Slider.tsx";
import {useSlider} from "../context/SliderContext.tsx";

export default function Portfolio() {

    const [loading, setLoading] = useState(true);
    const [pageSize, setPageSize] = useState(55);
    const [portfolio, setPortfolio] = useState<Portfolio>();
    const {setTextColor, setHideOnScroll} = useNavbar();
    const {value} = useSlider();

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
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        setPageSize(Math.floor(value * 0.6 + 25))
    }, [value]);

    useEffect(() => {

        console.log("Limit:", document.documentElement.scrollHeight - window.innerHeight)
    }, [pageSize]);

    return (
        <>
            <div className="relative min-h-screen">
                <div className="fixed inset-0">

                    <div className="absolute inset-0 bg-[#f2dbd5]"
                         style={{
                             backgroundImage: `url("/low-contrast-linen.png")`
                         }}>
                    </div>

                    <div className="absolute ml-3 bottom-32 w-[5vw] h-[20vh] z-20">
                        <Slider/>
                    </div>
                </div>

                <div
                    className={`absolute flex items-center justify-center left-1/2 -translate-x-1/2 mt-16 transition-all duration-200`}
                    style={
                        {
                            maxWidth: "85vw",
                            width: `${pageSize}vw`

                        }
                    }>
                    <div className="w-full flex flex-col justify-center items-center gap-2">
                        {portfolio?.images.map((it, index) => (
                            <img
                                key={index}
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