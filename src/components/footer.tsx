import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-hack-border bg-hack-charcoal">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
                    {/* Logo */}
                    <div className="flex items-center gap-1 text-lg font-bold tracking-tight">
                        <span className="text-foreground">KAYSERİ</span>
                        <span className="text-hack-red">HACK</span>
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
                        <Link href="/faq" className="transition-colors hover:text-foreground">
                            SSS
                        </Link>
                        <a href="mailto:hackathon@kayseri.bel.tr" className="transition-colors hover:text-foreground">
                            İletişim
                        </a>
                        <Link href="/sponsors" className="transition-colors hover:text-foreground">
                            Sponsorlar
                        </Link>
                        <Link href="#" className="transition-colors hover:text-foreground">
                            Gizlilik
                        </Link>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-8 border-t border-hack-border pt-8 text-center text-sm text-muted-foreground">
                    <p>© 2026 Kayseri Büyükşehir Belediyesi. Tüm hakları saklıdır.</p>
                    <p className="mt-1 text-xs">
                        Kayseri Hackathon 2026 — Kayseri&apos;nin geleceğini birlikte kodluyoruz.
                    </p>
                </div>
            </div>
        </footer>
    );
}
