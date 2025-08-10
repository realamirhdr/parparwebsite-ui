import PortfolioCard from "../components/PortfolioCard.tsx";
import {motion, useMotionValueEvent, useScroll, useTransform} from "framer-motion";
import {useEffect, useRef, useState} from "react";
import {getPortfolios, type PortfolioItem} from "../services/PortfolioService.ts";

type Props = {
    onScaleComplete: (isFullyScaled: boolean) => void
}

export default function PortfolioGridSection({onScaleComplete}: Props) {

    const [portfolios, setPortfolios] = useState<PortfolioItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getPortfolios()
            .then((data) => setPortfolios(data.slice(2, 5)))
            .finally(() => setLoading(false));
    }, []);

    const imageHeight = "72vh";
    const imageWidth = "30vw";

    const ref = useRef(null)

    const {scrollYProgress} = useScroll({
        target: ref,
        offset: ['start end', 'end start'], // scroll progress relative to this section
    })

    // Animate scale from 80% → 100% → 80%
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 1, 1])
    const borderRadius = useTransform(scrollYProgress, [0, 0.5, 1], ['2rem', '0rem', '2rem'])

    useMotionValueEvent(scale, "change", (latest) => {
        // console.log("Latest:" + latest)
        if (latest >= 0.99) {
            onScaleComplete(true) // fully scaled
        } else if (latest <= 0.95) {
            onScaleComplete(false) // scaled down
        }
    })

    return (
        <div className="relative h-full w-full bg-transparent">
            <motion.div
                ref={ref}
                style={{
                    scale, borderRadius, willChange: 'transform',
                    backgroundImage: `url("./CardBackground.png")`
                }}
                className="bg-amber-50 w- h-[100vh] mx-auto sticky top-0 z-10 flex items-center justify-center text-4xl text-black shadow-2xl"
            >

                <div className="h-[100vh] w-[80vw] rounded-2xl flex flex-col items-center justify-center">

                    {loading ? (
                        <div className="min-h-[300px] flex items-center justify-center">
                            <p>Loading...</p>
                        </div>
                    ) : (
                        <div
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

                            {portfolios.map((it) => (
                                <PortfolioCard
                                    key={it.id}
                                    title={it.title}
                                    description={it.caption} // fill if you have one; keeping empty here
                                    imageUrl={`https://localhost:7113/${it.thumbnailUrl}`} // API returns relative path
                                    cardHeight={imageHeight}
                                    cardWidth={imageWidth}
                                    overlayHeightPercent={30}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
