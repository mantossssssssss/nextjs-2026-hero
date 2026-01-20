'use client';

export default function Features() {
    return (
        <section className="w-full py-24 px-8 bg-apex-black text-white">
            <div className="max-w-7xl mx-auto space-y-24">

                {/* Tech Feature */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <span className="text-apex-green font-mono uppercase tracking-widest text-sm border border-apex-green px-3 py-1 rounded-full">
                            Technology
                        </span>
                        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
                            Sweat<br />Shield™
                        </h2>
                        <p className="text-xl text-neutral-400 max-w-md">
                            Molecole attive che si legano all'umidità della pelle, rilasciando nuove ondate di freschezza quando l'intensità aumenta.
                        </p>
                    </div>

                    <div className="relative h-[400px] w-full border border-neutral-800 bg-neutral-900/50 backdrop-blur-sm overflow-hidden flex items-center justify-center p-8">
                        {/* Visualizzazione astratta molecole */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-apex-green/20 via-transparent to-transparent opacity-50 blur-3xl" />
                        <div className="grid grid-cols-2 gap-4 w-full h-full relative z-10">
                            <div className="bg-neutral-800/80 rounded-lg p-6 flex flex-col justify-between">
                                <div className="w-8 h-8 rounded-full bg-apex-green animate-pulse" />
                                <span className="font-mono text-xs uppercase text-neutral-400">Activation</span>
                            </div>
                            <div className="bg-neutral-800/80 rounded-lg p-6 flex flex-col justify-between mt-8">
                                <div className="w-8 h-8 rounded-full border-2 border-white" />
                                <span className="font-mono text-xs uppercase text-neutral-400">Retention</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Olfactory Pyramid */}
                <div>
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-neutral-800 pb-8">
                        <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
                            Olfactory<br />Architecture
                        </h3>
                        <p className="text-neutral-400 md:text-right mt-4 md:mt-0 max-w-sm font-mono text-sm">
                            Progettato per evolversi: dall'esplosione iniziale alla persistenza di fondo.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Head */}
                        <div className="group border-t border-apex-green/30 pt-6 hover:border-apex-green transition-colors">
                            <span className="block text-4xl font-black text-transparent text-stroke opacity-20 group-hover:opacity-100 transition-opacity mb-4">
                                01
                            </span>
                            <h4 className="text-xl font-bold uppercase mb-2">Testa (0-15 min)</h4>
                            <p className="text-neutral-400 text-sm mb-4">Esplosione Immediata</p>
                            <ul className="space-y-2 font-mono text-sm text-apex-green">
                                <li>+ Menta Glaciale</li>
                                <li>+ Bergamotto Energizzante</li>
                                <li>+ Pepe Rosa Piccante</li>
                            </ul>
                        </div>

                        {/* Heart */}
                        <div className="group border-t border-apex-green/30 pt-6 hover:border-apex-green transition-colors">
                            <span className="block text-4xl font-black text-transparent text-stroke opacity-20 group-hover:opacity-100 transition-opacity mb-4">
                                02
                            </span>
                            <h4 className="text-xl font-bold uppercase mb-2">Cuore (15m - 4h)</h4>
                            <p className="text-neutral-400 text-sm mb-4">Resistenza Attiva</p>
                            <ul className="space-y-2 font-mono text-sm text-white">
                                <li>+ Salvia Sclarea</li>
                                <li>+ Lavanda Atletica</li>
                                <li>+ Accordo Ozono Marino</li>
                            </ul>
                        </div>

                        {/* Base */}
                        <div className="group border-t border-apex-green/30 pt-6 hover:border-apex-green transition-colors">
                            <span className="block text-4xl font-black text-transparent text-stroke opacity-20 group-hover:opacity-100 transition-opacity mb-4">
                                03
                            </span>
                            <h4 className="text-xl font-bold uppercase mb-2">Fondo (4h - 12h+)</h4>
                            <p className="text-neutral-400 text-sm mb-4">Signature Scent</p>
                            <ul className="space-y-2 font-mono text-sm text-neutral-400">
                                <li>+ Legno di Cedro</li>
                                <li>+ Ambra Grigia Sintetica</li>
                                <li>+ Muschio Bianco</li>
                            </ul>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
