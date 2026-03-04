"use client";

import { PRIZES } from "@/lib/data";
import { motion } from "framer-motion";
import { Trophy, Medal, Award, Check } from "lucide-react";

const placeIcons = [Trophy, Medal, Award];
const placeColors = [
    { border: "border-hack-gold/40", bg: "bg-hack-gold/10", text: "text-hack-gold", shadow: "shadow-hack-gold/10" },
    { border: "border-gray-400/30", bg: "bg-gray-400/10", text: "text-gray-400", shadow: "" },
    { border: "border-amber-700/30", bg: "bg-amber-700/10", text: "text-amber-600", shadow: "" },
];

export function Prizes() {
    return (
        <section id="oduller" className="relative py-24">
            <div className="absolute inset-0 noise-bg" />
            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        <span className="gradient-text">Ödüller</span>
                    </h2>
                    <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                        Toplam 150.000 ₺ ödül havuzu ve çok daha fazlası.
                    </p>
                </motion.div>

                {/* Prize Cards */}
                <div className="grid gap-6 md:grid-cols-3">
                    {PRIZES.map((prize, i) => {
                        const Icon = placeIcons[i];
                        const colors = placeColors[i];
                        const isFirst = i === 0;

                        return (
                            <motion.div
                                key={prize.place}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.15 }}
                                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                                className={`relative rounded-3xl border ${colors.border} bg-hack-surface/60 backdrop-blur-sm p-8 transition-shadow ${isFirst ? `shadow-2xl ${colors.shadow}` : ""
                                    }`}
                            >
                                {/* Badge */}
                                {isFirst && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                        <span className="rounded-full bg-hack-gold px-4 py-1 text-xs font-bold text-black uppercase tracking-wider">
                                            En Büyük Ödül
                                        </span>
                                    </div>
                                )}

                                {/* Icon */}
                                <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${colors.bg}`}>
                                    <Icon className={`h-7 w-7 ${colors.text}`} />
                                </div>

                                {/* Place */}
                                <p className={`text-sm font-medium ${colors.text} uppercase tracking-wider`}>
                                    {prize.title}
                                </p>

                                {/* Amount */}
                                <p className="mt-2 text-4xl font-bold text-foreground">
                                    {prize.amount}
                                </p>

                                {/* Perks */}
                                <ul className="mt-6 space-y-3">
                                    {prize.perks.map((perk) => (
                                        <li
                                            key={perk}
                                            className="flex items-start gap-2 text-sm text-muted-foreground"
                                        >
                                            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${colors.text}`} />
                                            {perk}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
