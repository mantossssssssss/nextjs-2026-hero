'use client';

import { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, useSpring } from 'framer-motion';

interface CanvasVideoProps {
    frameCount: number;
    folderPath: string; // e.g. "/images/sequence/"
    fileNamePrefix?: string; // e.g. "frame-"
    extension?: string; // e.g. "webp"
}

export default function CanvasVideo({
    frameCount,
    folderPath,
    fileNamePrefix = 'frame-',
    extension = 'jpg'
}: CanvasVideoProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // 1. Scroll bindings
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });

    // Map scroll (0-1) to frame index (0 - frameCount-1)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);
    const smoothFrameIndex = useSpring(frameIndex, { stiffness: 200, damping: 30 });

    // 2. Preload Logic (Simplified for demo)
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            // Construct filename: frame-001.webp
            const numStr = i.toString().padStart(3, '0');
            img.src = `${folderPath}${fileNamePrefix}${numStr}.${extension}`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount >= frameCount) {
                    setIsLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, [frameCount, folderPath, fileNamePrefix, extension]);

    // 3. Render Loop
    useEffect(() => {
        const render = () => {
            const canvas = canvasRef.current;
            if (!canvas || images.length === 0) return;

            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            // Determine current frame
            const currentFrame = Math.round(smoothFrameIndex.get());
            // Clamp index
            const safeIndex = Math.min(Math.max(currentFrame, 0), frameCount - 1);

            const img = images[safeIndex];

            if (img && img.complete) {
                // Resize canvas to match window or container
                // For performance, usually set dimension once or on resize event
                // Here we assume canvas is sized via CSS to fill, but internal resolution needs match
                // Let's keep it simple: drawImage covers canvas

                // Check if canvas internal resolution matches display size for sharpness
                const dpr = window.devicePixelRatio || 1;
                const rect = canvas.getBoundingClientRect();

                if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
                    canvas.width = rect.width * dpr;
                    canvas.height = rect.height * dpr;
                    ctx.scale(dpr, dpr);
                }

                // Draw image "cover" style
                const aspect = img.width / img.height;
                const canvasAspect = rect.width / rect.height;

                let drawWidth, drawHeight, offsetX, offsetY;

                if (canvasAspect > aspect) {
                    drawWidth = rect.width;
                    drawHeight = rect.width / aspect;
                    offsetX = 0;
                    offsetY = (rect.height - drawHeight) / 2;
                } else {
                    drawHeight = rect.height;
                    drawWidth = rect.height * aspect;
                    offsetY = 0;
                    offsetX = (rect.width - drawWidth) / 2;
                }

                ctx.clearRect(0, 0, rect.width, rect.height);
                ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
            }

            requestAnimationFrame(render);
        };

        const animationId = requestAnimationFrame(render);
        return () => cancelAnimationFrame(animationId);
    }, [smoothFrameIndex, images, frameCount]);

    return (
        <div ref={containerRef} className="relative h-[300vh] w-full bg-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="h-full w-full object-cover"
                />
                {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center text-white bg-black/50">
                        <p>Loading sequence...</p>
                    </div>
                )}
            </div>
        </div>
    );
}
