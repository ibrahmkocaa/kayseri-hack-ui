"use client";

import { motion } from "framer-motion";
import { SPONSORS, SPONSOR_BENEFITS } from "@/lib/data";
import { Check, Star, Award, Medal } from "lucide-react";

const tierConfig = {
    platinum: {
        label: "Platinum",
        icon: Star,
        bg: "bg-gradient-to-br from-purple-500/10 to-purple-700/10",
        border: "border-purple-500/20",
        text: "text-purple-400",
        size: "h-28 w-28",
    },
    gold: {
        label: "Gold",
        icon: Award,
        bg: "bg-gradient-to-br from-hack-gold/10 to-amber-700/10",
        border: "border-hack-gold/20",
        text: "text-hack-gold",
        size: "h-24 w-24",
    },
    silver: {
        label: "Silver",
        icon: Medal,
        bg: "bg-gradient-to-br from-gray-400/10 to-gray-600/10",
        border: "border-gray-500/20",
        text: "text-gray-400",
        size: "h-20 w-20",
    },
};

export default function SponsorsPage() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-16 text-center"
            >
                <h1 className="text-3xl font-bold sm:text-4xl">
                    <span className="gradient-text">Sponsorlar</span>
                </h1>
                <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
                    Kayseri Hackathon 2026&apos;yı destekleyen değerli kurumlar.
                </p>
            </motion.div>

            {/* Sponsor Tiers */}
            {(Object.keys(SPONSORS) as Array<keyof typeof SPONSORS>).map(
                (tier, tierIndex) => {
                    const config = tierConfig[tier];
                    const Icon = config.icon;
                    return (
                        <motion.div
                            key={tier}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: tierIndex * 0.15 }}
                            className="mb-16"
                        >
                            <div className="mb-8 flex items-center justify-center gap-2">
                                <Icon className={`h-5 w-5 ${config.text}`} />
                                <h2 className={`text-xl font-semibold ${config.text}`}>
                                    {config.label} Sponsorlar
                                </h2>
                            </div>

                            <div className="flex flex-wrap items-center justify-center gap-6">
                                {SPONSORS[tier].map((sponsor) => (
                                    <motion.div
                                        key={sponsor.name}
                                        whileHover={{
                                            y: -4,
                                            scale: 1.03,
                                            transition: { duration: 0.2 },
                                        }}
                                        className={`flex ${config.size} flex-col items-center justify-center rounded-3xl border ${config.border} ${config.bg} backdrop-blur-sm`}
                                    >
                                        <span
                                            className={`text-2xl font-bold ${config.text}`}
                                        >
                                            {sponsor.logo}
                                        </span>
                                        <span className="mt-2 text-[10px] text-muted-foreground text-center px-2 leading-tight">
                                            {sponsor.name}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    );
                }
            )}

            {/* Sponsor Benefits */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-24"
            >
                <h2 className="mb-12 text-center text-2xl font-bold">
                    Sponsor <span className="gradient-text">Paketleri</span>
                </h2>

                <div className="grid gap-6 md:grid-cols-3">
                    {SPONSOR_BENEFITS.map((pkg, i) => {
                        const tierKey = pkg.tier.toLowerCase() as keyof typeof tierConfig;
                        const config = tierConfig[tierKey];
                        return (
                            <motion.div
                                key={pkg.tier}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                                className={`rounded-3xl border ${config.border} bg-hack-surface/40 backdrop-blur-sm p-8`}
                            >
                                <div className="mb-4">
                                    <span
                                        className={`text-sm font-medium uppercase tracking-wider ${config.text}`}
                                    >
                                        {pkg.tier}
                                    </span>
                                </div>

                                <p className="text-2xl font-bold text-foreground mb-6">
                                    {pkg.price}
                                </p>

                                <ul className="space-y-3">
                                    {pkg.benefits.map((benefit) => (
                                        <li
                                            key={benefit}
                                            className="flex items-start gap-2 text-sm text-muted-foreground"
                                        >
                                            <Check
                                                className={`mt-0.5 h-4 w-4 shrink-0 ${config.text}`}
                                            />
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>
        </div>
    );
}
