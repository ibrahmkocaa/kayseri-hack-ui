"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useCountdown } from "@/hooks/useCountdown";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, Clock, ArrowRight } from "lucide-react";

export function Hero() {
    const countdown = useCountdown("2026-05-15T18:00:00");

    return (
        <section className="relative overflow-hidden py-20 lg:py-32">
            {/* Background decorations */}
            <div className="absolute inset-0 noise-bg" />
            <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-hack-red/5 blur-[120px]" />
            <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-hack-gold/5 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="relative z-10"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="mb-6 inline-flex items-center gap-2 rounded-full border border-hack-border bg-hack-surface/50 px-4 py-1.5 text-sm text-muted-foreground"
                        >
                            <span className="h-2 w-2 rounded-full bg-hack-red animate-pulse" />
                            Başvurular Açık
                        </motion.div>

                        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                            <span className="text-foreground">KAYSERİ</span>
                            <br />
                            <span className="gradient-text">HACKATHON</span>
                            <br />
                            <span className="text-foreground">2026</span>
                        </h1>

                        <p className="mt-6 max-w-lg text-lg text-muted-foreground leading-relaxed">
                            Kayseri&apos;nin geleceğini kodla. 48 saat boyunca şehrin
                            sorunlarına teknoloji ile çözüm üret.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <Button
                                asChild
                                size="lg"
                                className="bg-hack-red hover:bg-hack-red-light text-white rounded-2xl px-8 text-base h-12"
                            >
                                <Link href="/apply">
                                    Hemen Başvur
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                size="lg"
                                className="rounded-2xl px-8 text-base h-12 border-hack-border bg-transparent hover:bg-hack-surface-light"
                            >
                                <a href="#temalar">Detayları İncele</a>
                            </Button>
                        </div>
                    </motion.div>

                    {/* Right Content — Countdown + Event Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                        className="relative z-10 flex flex-col gap-6"
                    >
                        {/* Countdown Card */}
                        <div className="rounded-3xl border border-hack-border bg-hack-surface/60 backdrop-blur-xl p-8">
                            <p className="mb-4 text-sm font-medium text-muted-foreground uppercase tracking-wider">
                                Etkinliğe Kalan Süre
                            </p>
                            <div className="grid grid-cols-3 gap-4">
                                {[
                                    { value: countdown.days, label: "Gün" },
                                    { value: countdown.hours, label: "Saat" },
                                    { value: countdown.minutes, label: "Dakika" },
                                ].map((item) => (
                                    <div
                                        key={item.label}
                                        className="flex flex-col items-center rounded-2xl border border-hack-border bg-hack-charcoal/50 p-4"
                                    >
                                        <span className="text-3xl font-bold text-foreground sm:text-4xl tabular-nums">
                                            {String(item.value).padStart(2, "0")}
                                        </span>
                                        <span className="mt-1 text-xs text-muted-foreground uppercase tracking-wider">
                                            {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Event Details Card */}
                        <div className="rounded-3xl border border-hack-border bg-hack-surface/60 backdrop-blur-xl p-6">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-hack-red/10">
                                        <CalendarDays className="h-5 w-5 text-hack-red" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-foreground">
                                            15–17 Mayıs 2026
                                        </p>
                                        <p className="text-xs text-muted-foreground">Cuma – Pazar</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-hack-gold/10">
                                        <MapPin className="h-5 w-5 text-hack-gold" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-foreground">
                                            Kayseri Kongre Merkezi
                                        </p>
                                        <p className="text-xs text-muted-foreground">Kocasinan, Kayseri</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-hack-red/10">
                                        <Clock className="h-5 w-5 text-hack-red" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-foreground">48 Saat</p>
                                        <p className="text-xs text-muted-foreground">
                                            Kesintisiz hackathon deneyimi
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
