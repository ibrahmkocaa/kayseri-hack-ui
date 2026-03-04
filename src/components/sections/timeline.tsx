"use client";

import { TIMELINE } from "@/lib/data";
import { motion } from "framer-motion";

export function Timeline() {
    return (
        <section id="takvim" className="relative py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Etkinlik <span className="gradient-text">Takvimi</span>
                    </h2>
                    <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                        Başvurudan ödül törenine kadar tüm süreç.
                    </p>
                </motion.div>

                {/* Vertical Timeline */}
                <div className="relative mx-auto max-w-2xl">
                    {/* Line */}
                    <div className="absolute left-4 top-0 h-full w-px bg-hack-border sm:left-1/2 sm:-translate-x-px" />

                    <div className="space-y-12">
                        {TIMELINE.map((item, i) => {
                            const isLeft = i % 2 === 0;
                            return (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-80px" }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    className={`relative flex items-start gap-6 sm:gap-0 ${isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                                        }`}
                                >
                                    {/* Dot */}
                                    <div className="absolute left-4 top-1 z-10 sm:left-1/2 sm:-translate-x-1/2">
                                        <div
                                            className={`h-3 w-3 rounded-full border-2 ${item.active
                                                    ? "border-hack-red bg-hack-red shadow-lg shadow-hack-red/40"
                                                    : "border-hack-border bg-hack-surface"
                                                }`}
                                        />
                                    </div>

                                    {/* Content */}
                                    <div
                                        className={`ml-12 sm:ml-0 sm:w-1/2 ${isLeft ? "sm:pr-12 sm:text-right" : "sm:pl-12 sm:text-left"
                                            }`}
                                    >
                                        <span className="text-xs font-medium text-hack-gold uppercase tracking-wider">
                                            {item.date}
                                        </span>
                                        <h3 className="mt-1 text-lg font-semibold text-foreground">
                                            {item.title}
                                        </h3>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {item.description}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
