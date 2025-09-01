import SmartImage from "./SmartImage.tsx";

type PortfolioCardProps = {
    title: string
    description: string
    imageUrl: string
    overlayHeightPercent: number // e.g. 30
    ratio: number,
    heightPercent: string
}

export default function PortfolioCard({
                                          title,
                                          description,
                                          imageUrl,
                                          overlayHeightPercent,
                                          ratio,
                                          heightPercent,
                                      }: PortfolioCardProps) {

    const fadeInPosition = (overlayHeightPercent * 2) / 3
    console.log(imageUrl)
    return (
        <div className={`flex flex-row justify-center items-center w-full h-full`} style={{
            aspectRatio: ratio
        }}>
            <div
                className="ring-1 ring-white/30 shadow-black shadow-2xl rounded-xl overflow-hidden scale-100 hover:scale-105 transition duration-500 hover:shadow-2xl hover:shadow-amber-950"
                style={{
                     height: heightPercent,
                     width: heightPercent,
                    // maxHeight: "600px",
                    // maxWidth: "400px",
                }}
            >
                <div className="relative h-full">
                    {/*<img*/}
                    {/*    src={imageUrl}*/}
                    {/*    alt={title}*/}
                    {/*    className="w-full h-full object-cover object-top z-10"*/}
                    {/*/>*/}

                    <SmartImage src={imageUrl}
                                className="w-full h-[85%] z-10"/>

                    {/* Gradient fade from black to dark */}
                    <div
                        className="absolute bottom-0 w-full z-20 bg-gradient-to-t from-black/100 to-black/100"
                        style={{height: `${fadeInPosition - 0.9}%`}}
                    />

                    {/* Gradient fade from dark to transparent */}
                    <div
                        className="absolute w-full z-20 bg-gradient-to-t from-black/100 to-transparent"
                        style={{
                            bottom: `${fadeInPosition + 0.00000001 - 1}%`,
                            height: `${overlayHeightPercent - fadeInPosition}%`,
                        }}
                    />

                    {/* Text block with full overlay gradient */}
                    <div
                        className="absolute bottom-0 inset-x-0 z-30 bg-gradient-to-t from-black/80 to-transparent"
                        style={{ height: `${overlayHeightPercent}%` }}   // keep your % height
                    >
                        <div className="flex h-full flex-col p-3 text-white text-center drop-shadow gap-3">
                            <h1 className="font-semibold text-2xl line-clamp-2 mt-0.5">{title}</h1>
                             <p className="line-clamp-2 text-base leading-snug">{description}</p>

                            <button
                                className="mt-auto w-full text-sm text-black bg-[#CBBEB5] hover:bg-[#A8988E] py-2.5 rounded-lg transition-colors"
                            >
                                View Portfolio
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
