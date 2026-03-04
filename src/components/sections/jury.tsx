"use client";

import { JURY } from "@/lib/data";
import { motion } from "framer-motion";

export function Jury() {
    return (
        <section id="juri" className="relative py-24">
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
                        <span className="gradient-text">Jüri</span> Üyeleri
                    </h2>
                    <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                        Alanında uzman jüri üyelerimiz projelerinizi değerlendirecek.
                    </p>
                </motion.div>

                {/* Jury Cards */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {JURY.map((member, i) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            whileHover={{ y: -6, transition: { duration: 0.2 } }}
                            className="group flex flex-col items-center rounded-3xl border border-hack-border bg-hack-surface/40 backdrop-blur-sm p-8 text-center transition-colors hover:border-hack-red/30"
                        >
                            {/* Avatar */}
                            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-hack-red/20 to-hack-gold/20 text-2xl font-bold text-foreground transition-transform group-hover:scale-105">
                                {member.initials}
                            </div>

                            {/* Name */}
                            <h3 className="text-base font-semibold text-foreground">
                                {member.name}
                            </h3>

                            {/* Role */}
                            <p className="mt-1 text-sm font-medium text-hack-red">
                                {member.role}
                            </p>

                            {/* Org */}
                            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                                {member.org}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
