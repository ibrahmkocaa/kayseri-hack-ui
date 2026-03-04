"use client";

import { useState } from "react";
import { THEMES, THEME_CATEGORIES } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";

export function Themes() {
    const [activeCategory, setActiveCategory] = useState("Hepsi");

    const filteredThemes =
        activeCategory === "Hepsi"
            ? THEMES
            : THEMES.filter((t) => t.category === activeCategory);

    return (
        <section id="temalar" className="relative py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Hackathon <span className="gradient-text">Temaları</span>
                    </h2>
                    <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                        Kayseri&apos;nin öncelikli sorun alanlarına odaklanan 6 tema
                        arasından seçim yapın.
                    </p>
                </motion.div>

                {/* Filter Chips */}
                <div className="mb-10 flex flex-wrap justify-center gap-2">
                    {THEME_CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${activeCategory === cat
                                    ? "bg-hack-red text-white shadow-lg shadow-hack-red/20"
                                    : "border border-hack-border bg-hack-surface/40 text-muted-foreground hover:text-foreground hover:bg-hack-surface-light"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Theme Cards Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    <AnimatePresence mode="popLayout">
                        {filteredThemes.map((theme) => {
                            const Icon = theme.icon;
                            return (
                                <motion.div
                                    key={theme.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                    whileHover={{ y: -6, transition: { duration: 0.2 } }}
                                    className="group rounded-3xl border border-hack-border bg-hack-surface/40 backdrop-blur-sm p-6 transition-colors hover:border-hack-red/30"
                                >
                                    {/* Theme Number & Icon */}
                                    <div className="mb-4 flex items-center justify-between">
                                        <span className="text-xs font-medium text-hack-gold uppercase tracking-wider">
                                            {theme.number}
                                        </span>
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-hack-red/10 text-hack-red transition-colors group-hover:bg-hack-red group-hover:text-white">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                    </div>

                                    {/* Title */}
                                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                                        {theme.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {theme.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
