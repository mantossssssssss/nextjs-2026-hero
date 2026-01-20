'use client';

import { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import CanvasVideo from '@/components/ui/CanvasVideo';

export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null);

    // Track scroll progress of the entire Hero section (which matches CanvasVideo height)
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end end']
    });

    // --- TRANSITIONS ---

    // Phase 1: Intro (0% - 25%)
    const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
    const scale1 = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);

    // Phase 2: Tech (30% - 60%)
    const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.55, 0.65], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.25, 0.65], [50, -50]);
    const blur2 = useTransform(scrollYProgress, [0.25, 0.35, 0.55, 0.65], [10, 0, 0, 10]); // Motion blur effect

    // Phase 3: Outro (65% - 100%)
    const opacity3 = useTransform(scrollYProgress, [0.6, 0.7, 0.9, 1], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.6, 1], [50, 0]);
    const scale3 = useTransform(scrollYProgress, [0.6, 1], [0.9, 1]);

    return (
        <section ref={sectionRef} className="relative w-full bg-apex-black">
            {/* 
         Video Background 
         CanvasVideo creates a h-[300vh] container internally,
         so this section naturally expands to 300vh.
      */}
            <CanvasVideo frameCount={192} folderPath="/images/sequence/" />

            {/* OVERLAY: Sticky Container for Text */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center p-6 md:p-12 z-10 mix-blend-difference text-white overflow-hidden">

                    {/* --- STAGE 1: INTRO --- */}
                    <motion.div
                        style={{ opacity: opacity1, y: y1, scale: scale1 }}
                        className="absolute inset-0 flex flex-col justify-between p-6 md:p-12"
                    >
                        <header className="flex justify-between items-start pointer-events-auto">
                            <h1 className="text-[clamp(3.5rem,11vw,14rem)] leading-[0.85] font-black tracking-tighter uppercase relative text-left">
                                <span className="block">Peak</span>
                                <span className="block text-apex-green">Performance</span>
                                <span className="block">Signature</span>
                                <span className="block">Scent</span>
                            </h1>
                        </header>

                        <div className="w-full md:w-1/3 self-end pointer-events-auto hidden md:block">
                            <div className="border-l-4 border-apex-green pl-6 py-2">
                                <p className="text-xl font-medium leading-tight font-sans text-white/90 text-left">
                                    "L'unico Eau de Parfum progettato scientificamente per potenziare la tua performance."
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* --- STAGE 2: TECHNOLOGY --- */}
                    <motion.div
                        style={{ opacity: opacity2, y: y2, filter: `blur(${blur2})` }}
                        className="absolute w-full max-w-6xl text-center"
                    >
                        <h2 className="text-[clamp(3rem,8vw,8rem)] font-black uppercase tracking-tighter leading-none mb-6">
                            Sweat<span className="text-apex-green">Shield™</span><br />Activated
                        </h2>
                        <div className="flex justify-center mb-8">
                            <div className="w-24 h-1 bg-apex-green rounded-full" />
                        </div>
                        <p className="text-2xl md:text-3xl font-medium font-sans max-w-3xl mx-auto text-neutral-200">
                            Molecole intelligenti che reagiscono all'umidità della pelle.<br />
                            <span className="text-apex-green">Più ti alleni, più profumi.</span>
                        </p>
                    </motion.div>

                    {/* --- STAGE 3: OUTRO --- */}
                    <motion.div
                        style={{ opacity: opacity3, y: y3, scale: scale3 }}
                        className="absolute w-full max-w-7xl text-center"
                    >
                        <h2 className="text-[clamp(4rem,10vw,12rem)] font-black uppercase tracking-tighter leading-[0.85] text-white mb-12">
                            Unstoppable<br /><span className="text-apex-green text-stroke">Freshness</span>
                        </h2>

                        <div className="flex flex-col md:flex-row gap-6 justify-center items-center pointer-events-auto">
                            <button className="px-10 py-5 bg-apex-green text-apex-black font-black uppercase tracking-widest text-lg hover:bg-white transition-colors duration-300">
                                Acquista Ora
                            </button>
                            <button className="px-10 py-5 border-2 border-white text-white font-bold uppercase tracking-widest text-lg hover:bg-white hover:text-black transition-colors duration-300">
                                Scopri la Tecnologia
                            </button>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
