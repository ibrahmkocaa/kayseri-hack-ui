"use client";

import { motion } from "framer-motion";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { FAQS } from "@/lib/data";
import { Mail } from "lucide-react";

export default function FAQPage() {
    return (
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12 text-center"
            >
                <h1 className="text-3xl font-bold sm:text-4xl">
                    Sıkça Sorulan <span className="gradient-text">Sorular</span>
                </h1>
                <p className="mt-3 text-muted-foreground">
                    Hackathon hakkında merak ettikleriniz.
                </p>
            </motion.div>

            {/* FAQ Accordion */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="rounded-3xl border border-hack-border bg-hack-surface/40 backdrop-blur-sm p-6 sm:p-8"
            >
                <Accordion type="single" collapsible className="space-y-2">
                    {FAQS.map((faq, i) => (
                        <AccordionItem
                            key={i}
                            value={`faq-${i}`}
                            className="border-hack-border rounded-2xl border px-4 data-[state=open]:bg-hack-charcoal/30"
                        >
                            <AccordionTrigger className="text-sm font-medium hover:no-underline text-left py-4 [&[data-state=open]>svg]:text-hack-red">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-sm text-muted-foreground pb-4 leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </motion.div>

            {/* Contact CTA */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-12 text-center"
            >
                <p className="text-muted-foreground mb-4">
                    Sorunuz burada yok mu? Bize ulaşın.
                </p>
                <Button
                    asChild
                    variant="outline"
                    className="rounded-2xl border-hack-border bg-transparent hover:bg-hack-surface-light px-8"
                >
                    <a href="mailto:hackathon@kayseri.bel.tr">
                        <Mail className="mr-2 h-4 w-4" />
                        İletişim
                    </a>
                </Button>
            </motion.div>
        </div>
    );
}
