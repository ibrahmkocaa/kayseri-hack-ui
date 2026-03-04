"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function RegisterCTA() {
    return (
        <section className="relative py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative overflow-hidden rounded-3xl border border-hack-border bg-hack-surface/60 backdrop-blur-xl p-12 text-center md:p-20"
                >
                    {/* Background decorations */}
                    <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-hack-red/10 blur-[80px]" />
                    <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-hack-gold/10 blur-[80px]" />

                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                            Hazır mısın?
                        </h2>
                        <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
                            500 katılımcı arasında yerini al. Başvurular{" "}
                            <span className="text-hack-gold font-medium">30 Nisan 2026</span>
                            &apos;da kapanıyor.
                        </p>
                        <div className="mt-10">
                            <Button
                                asChild
                                size="lg"
                                className="bg-hack-red hover:bg-hack-red-light text-white rounded-2xl px-10 text-base h-14 text-lg"
                            >
                                <Link href="/apply">
                                    Ekibini Kaydet
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
