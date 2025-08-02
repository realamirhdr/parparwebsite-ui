type PortfolioCardProps = {
    title: string
    description: string
    imageUrl: string
    cardHeight: string // e.g. "55vh"
    cardWidth: string  // e.g. "clamp(160px, 18vw, 260px)"
    overlayHeightPercent: number // e.g. 30
}

export default function PortfolioCard({
                                          title,
                                          description,
                                          imageUrl,
                                          cardHeight,
                                          cardWidth,
                                          overlayHeightPercent,
                                      }: PortfolioCardProps) {

    const fadeInPosition = (overlayHeightPercent * 2) / 3

    return (
        <div className={`flex flex-row justify-center items-center`} style={{
            height: cardHeight,
            width: cardWidth,
        }}>
            <div
                className="shadow-black shadow-2xl rounded-lg overflow-hidden scale-100 hover:scale-105 transition duration-500 hover:shadow-2xl hover:shadow-amber-950"
                style={{
                    height: "85%",
                    width: "85%",
                    maxHeight: "500px",
                    maxWidth: "300px",
                }}
            >
                <div className="relative h-full">
                    <img
                        src={imageUrl}
                        alt={title}
                        className="w-full h-full object-cover z-10"
                    />

                    {/* Gradient fade from black to dark */}
                    <div
                        className="absolute bottom-0 w-full z-20 bg-gradient-to-t from-black/100 to-black/70"
                        style={{height: `${fadeInPosition}%`}}
                    />

                    {/* Gradient fade from dark to transparent */}
                    <div
                        className="absolute w-full z-20 bg-gradient-to-t from-black/70 to-transparent"
                        style={{
                            bottom: `${fadeInPosition + 0.001}%`,
                            height: `${overlayHeightPercent - fadeInPosition}%`,
                        }}
                    />

                    {/* Text block with full overlay gradient */}
                    <div
                        className="absolute bottom-0 w-full z-30 bg-gradient-to-t from-black/100 to-transparent"
                        style={{height: `${overlayHeightPercent}%`}}
                    >
                        <div className="drop-shadow-[0_0_2px_black] p-2 flex flex-col text-white gap-2 text-center">
                            <h1 className="font-semibold text-2xl">{title}</h1>
                            <p className="text-sm leading-snug">{description}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
