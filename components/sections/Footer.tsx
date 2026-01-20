'use client';

export default function Footer() {
    return (
        <footer className="bg-apex-black text-white border-t border-neutral-900 py-16 px-8">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
                <div>
                    <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Apex Athletics</h3>
                    <p className="max-w-xs text-neutral-500 text-sm">
                        Peak Performance, Signature Scent.
                        Milano, Italia.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-16">
                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest text-neutral-400 mb-6">Shop</h4>
                        <ul className="space-y-4 text-sm font-medium">
                            <li><a href="#" className="hover:text-apex-green transition-colors">Apex Volt</a></li>
                            <li><a href="#" className="hover:text-apex-green transition-colors">Refills</a></li>
                            <li><a href="#" className="hover:text-apex-green transition-colors">Gift Sets</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest text-neutral-400 mb-6">Company</h4>
                        <ul className="space-y-4 text-sm font-medium">
                            <li><a href="#" className="hover:text-apex-green transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-apex-green transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-apex-green transition-colors">Shipping</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-600">
                <p>&copy; 2026 APEX Athletics S.r.l. All rights reserved.</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white">Privacy</a>
                    <a href="#" className="hover:text-white">Terms</a>
                </div>
            </div>
        </footer>
    );
}
