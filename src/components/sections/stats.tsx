"use client";

import { STATS } from "@/lib/data";
import { motion } from "framer-motion";

export function Stats() {
    return (
        <section className="relative py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {STATS.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            whileHover={{ y: -4, transition: { duration: 0.2 } }}
                            className="flex flex-col items-center rounded-2xl border border-hack-border bg-hack-surface/40 backdrop-blur-sm p-6 text-center"
                        >
                            <span className="text-3xl font-bold text-foreground sm:text-4xl">
                                {stat.value}
                            </span>
                            <span className="mt-2 text-sm text-muted-foreground">
                                {stat.label}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
