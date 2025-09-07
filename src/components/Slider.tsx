import {useSlider} from "../context/SliderContext.tsx";

export default function Slider() {
    const {value, setValue} = useSlider();

    return (
        <div className="flex flex-row justify-center items-center gap-2 w-full h-full">
            <div className="h-[90%] w-[50%] flex flex-col justify-center items-center">
                <input
                    type="range"
                    min={0}
                    max={100}
                    defaultValue={0}
                    onChange={(e) => setValue(Number(e.target.value))}
                    className="accent-black rotate-[-90deg]"
                />
            </div>

            <div className="w-[33%] aspect-square flex flex-col justify-center items-center">
                <p className="text-lg font-semibold">{value}</p>
            </div>
        </div>
    );
}