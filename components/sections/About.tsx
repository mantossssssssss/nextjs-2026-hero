'use client';

export default function About() {
    return (
        <section className="w-full py-24 px-8 bg-white text-apex-black">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-center">
                <div className="md:w-1/2">
                    <div className="relative">
                        {/* Abstract shape or founder image placeholder */}
                        <div className="w-full aspect-[3/4] bg-neutral-100 flex items-center justify-center border border-neutral-200">
                            <span className="text-neutral-400 font-mono text-sm uppercase">[Founder Image Placeholder]</span>
                        </div>
                        <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-apex-green z-0" />
                    </div>
                </div>

                <div className="md:w-1/2 space-y-8">
                    <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9]">
                        Born from <span className="text-transparent bg-clip-text bg-gradient-to-r from-apex-black to-apex-grey">Sweat</span> & Science
                    </h2>
                    <div className="space-y-6 text-lg font-medium text-neutral-600">
                        <p>
                            Creato da <strong>Marco Santini</strong>, ex triatleta professionista e chimico dei materiali, APEX nasce da una frustrazione personale: profumi che svaniscono al primo sprint.
                        </p>
                        <div className="border-l-4 border-apex-black pl-6">
                            <p className="italic text-apex-black font-semibold text-xl">
                                "Se possiamo creare tessuti tecnici che gestiscono il sudore, perché non fragranze che lo fanno?"
                            </p>
                        </div>
                        <p>
                            Collaborando con <strong>Grasse Lab</strong> e il <strong>Politecnico di Milano</strong>, abbiamo sviluppato un profumo che non solo resiste, ma si evolve con la tua intensità.
                        </p>
                    </div>

                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-neutral-200">
                        <div>
                            <h4 className="font-black text-3xl">2023</h4>
                            <p className="text-sm font-mono text-neutral-500 uppercase">Fondazione</p>
                        </div>
                        <div>
                            <h4 className="font-black text-3xl">12h+</h4>
                            <p className="text-sm font-mono text-neutral-500 uppercase">Persistenza</p>
                        </div>
                        <div>
                            <h4 className="font-black text-3xl">100%</h4>
                            <p className="text-sm font-mono text-neutral-500 uppercase">Performance</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
