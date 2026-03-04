"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
} from "@/components/ui/sheet";
import { NAV_LINKS } from "@/lib/data";
import { motion } from "framer-motion";

export function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const isLanding = pathname === "/";

    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-50 w-full glass"
        >
            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-1 text-lg font-bold tracking-tight" aria-label="Ana Sayfa">
                    <span className="text-foreground">KAYSERİ</span>
                    <span className="text-hack-red">HACK</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden items-center gap-1 md:flex">
                    {NAV_LINKS.map((link) => {
                        const isAnchor = link.href.startsWith("#");
                        if (isAnchor && !isLanding) {
                            return (
                                <Link
                                    key={link.href}
                                    href={`/${link.href}`}
                                    className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    {link.label}
                                </Link>
                            );
                        }
                        if (isAnchor) {
                            return (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    {link.label}
                                </a>
                            );
                        }
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`rounded-lg px-3 py-2 text-sm transition-colors ${pathname === link.href
                                        ? "text-foreground"
                                        : "text-muted-foreground hover:text-foreground"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </div>

                {/* Desktop CTA */}
                <div className="hidden md:flex">
                    <Button asChild className="bg-hack-red hover:bg-hack-red-light text-white rounded-xl px-6">
                        <Link href="/apply">Başvur</Link>
                    </Button>
                </div>

                {/* Mobile Menu */}
                <div className="md:hidden">
                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" aria-label="Menüyü Aç">
                                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-72 bg-hack-surface border-hack-border">
                            <SheetTitle className="sr-only">Navigasyon Menüsü</SheetTitle>
                            <div className="mt-8 flex flex-col gap-2">
                                {NAV_LINKS.map((link) => {
                                    const isAnchor = link.href.startsWith("#");
                                    if (isAnchor && !isLanding) {
                                        return (
                                            <Link
                                                key={link.href}
                                                href={`/${link.href}`}
                                                onClick={() => setOpen(false)}
                                                className="rounded-xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-hack-surface-light hover:text-foreground"
                                            >
                                                {link.label}
                                            </Link>
                                        );
                                    }
                                    if (isAnchor) {
                                        return (
                                            <a
                                                key={link.href}
                                                href={link.href}
                                                onClick={() => setOpen(false)}
                                                className="rounded-xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-hack-surface-light hover:text-foreground"
                                            >
                                                {link.label}
                                            </a>
                                        );
                                    }
                                    return (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            onClick={() => setOpen(false)}
                                            className={`rounded-xl px-4 py-3 text-sm transition-colors hover:bg-hack-surface-light ${pathname === link.href
                                                    ? "text-foreground bg-hack-surface-light"
                                                    : "text-muted-foreground hover:text-foreground"
                                                }`}
                                        >
                                            {link.label}
                                        </Link>
                                    );
                                })}
                                <div className="mt-4 px-4">
                                    <Button asChild className="w-full bg-hack-red hover:bg-hack-red-light text-white rounded-xl">
                                        <Link href="/apply" onClick={() => setOpen(false)}>
                                            Başvur
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </nav>
        </motion.header>
    );
}
