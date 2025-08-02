type PantoneSwatchProps = {
    text1: string;
    text2: string;
    text3: string;
    color: string;
};

export default function PantoneSwatch({text1, text2, text3, color}: PantoneSwatchProps) {

    return (
        <>
            <div
                className="transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] hover:scale-110 hover:-translate-y-3 hover:rotate-[1deg] hover:shadow-16xl">

                <div className="shadow-xl shadow-black/50 border border-gray-300">
                    <div
                        className="w-[80vw] max-w-[250px] aspect-[2/3] flex flex-col justify-end"
                        style={{backgroundColor: color}}>

                        <div className="bg-white w-full aspect-[2/1]">
                            <div className="items-left ml-[4.5%] tracking-tight font-sans">
                                <p className="text-[clamp(1px,10vw,31.25px)] font-bold uppercase text-black flex">
                                    {text1}
                                </p>

                                {text2 && (
                                    <p className="text-[clamp(1px,5vw,15.625px)] uppercase text-gray-600 flex">
                                        {text2}
                                    </p>
                                )}

                                <p className="text-[clamp(1px,8vw,25px)] font-semibold text-gray-600 flex">
                                    {text3}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )


}