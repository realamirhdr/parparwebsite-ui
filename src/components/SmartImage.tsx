import { useEffect, useRef } from "react";
import smartcrop from "smartcrop";

type Props = {
    src: string;
    className?: string; // set size with Tailwind, e.g. "w-64 h-40"
};

export default function SmartImage({ src, className }: Props) {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const el = wrapperRef.current;
        const canvas = canvasRef.current;
        if (!el || !canvas) return;

        const draw = async () => {
            const w = el.clientWidth;
            const h = el.clientHeight;

            if (w === 0 || h === 0) return;


            const img = await loadImage(src);

            // run smartcrop on a downscaled proxy
            const { topCrop } = await smartcrop.crop(img, { width: w, height: h });

            // render into canvas
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            ctx.drawImage(
                img,
                topCrop.x, topCrop.y, topCrop.width, topCrop.height,
                0, 0, w, h
            );
        };

        draw();
    }, [src]);

    return (
        <div ref={wrapperRef} className={className}>
            <canvas ref={canvasRef} className="w-full h-full block" />
        </div>
    );
}

function loadImage(src: string) {
    return new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous"; // needed if loading from another domain
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}
