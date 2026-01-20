'use client';

export default function Product() {
    return (
        <section className="w-full py-32 px-8 bg-neutral-100 text-apex-black relative overflow-hidden">
            {/* Background Typography */}
            <div className="absolute inset-0 overflow-hidden flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
                <span className="text-[20vw] font-black uppercase tracking-tighter whitespace-nowrap">
                    Apex Volt
                </span>
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <header className="text-center mb-16">
                    <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4">
                        Apex Volt
                    </h2>
                    <p className="text-xl font-medium text-neutral-600 uppercase tracking-widest">
                        Eau de Parfum Sport Performance
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* 75ml Card */}
                    <div className="bg-white p-8 border border-neutral-200 hover:border-apex-black transition-colors duration-300 flex flex-col group">
                        <div className="flex justify-between items-start mb-8">
                            <span className="font-black text-4xl">75ml</span>
                            <span className="bg-neutral-100 px-3 py-1 text-xs font-mono uppercase rounded-full">Starter</span>
                        </div>
                        <div className="flex-grow space-y-4 mb-8">
                            <p className="text-neutral-600">Perfetto per la gym bag e i viaggi.</p>
                            <ul className="text-sm font-mono space-y-2">
                                <li className="flex items-center gap-2">
                                    <div className="w-1 h-1 bg-apex-green rounded-full" />
                                    30-45 giorni di utilizzo
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1 h-1 bg-apex-green rounded-full" />
                                    TSA Compliant
                                </li>
                            </ul>
                        </div>
                        <div className="border-t border-neutral-100 pt-8 flex items-end justify-between">
                            <span className="text-3xl font-bold">€89</span>
                            <button className="bg-black text-white px-6 py-3 font-bold uppercase hover:bg-apex-green hover:text-black transition-colors w-full md:w-auto">
                                Add to Cart
                            </button>
                        </div>
                    </div>

                    {/* 100ml Card */}
                    <div className="bg-apex-black p-8 border border-apex-black text-white ring-4 ring-apex-green/20 flex flex-col relative transform md:-translate-y-4 shadow-2xl">
                        <div className="absolute top-0 right-0 bg-apex-green text-black px-4 py-1 font-bold text-xs uppercase tracking-wider">
                            Best Value
                        </div>
                        <div className="flex justify-between items-start mb-8">
                            <span className="font-black text-4xl text-apex-green">100ml</span>
                            <span className="bg-neutral-800 px-3 py-1 text-xs font-mono uppercase rounded-full border border-neutral-700">Pro</span>
                        </div>
                        <div className="flex-grow space-y-4 mb-8">
                            <p className="text-neutral-400">Per l'atleta che non salta mai un giorno.</p>
                            <ul className="text-sm font-mono space-y-2 text-neutral-300">
                                <li className="flex items-center gap-2">
                                    <div className="w-1 h-1 bg-apex-green rounded-full" />
                                    60+ giorni di utilizzo
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1 h-1 bg-apex-green rounded-full" />
                                    + 1 Travel Sample in omaggio
                                </li>
                            </ul>
                        </div>
                        <div className="border-t border-neutral-800 pt-8 flex items-end justify-between">
                            <span className="text-3xl font-bold text-white">€119</span>
                            <button className="bg-apex-green text-black px-6 py-3 font-bold uppercase hover:bg-white transition-colors w-full md:w-auto">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
