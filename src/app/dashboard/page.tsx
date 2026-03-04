"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCountdown } from "@/hooks/useCountdown";
import { MOCK_TEAM, ANNOUNCEMENTS, MENTOR_SLOTS } from "@/lib/data";
import {
    LayoutDashboard,
    Users,
    Bell,
    FileText,
    CheckCircle2,
    Clock,
    CalendarDays,
    MapPin,
    Info,
    AlertTriangle,
} from "lucide-react";

const SIDEBAR_ITEMS = [
    { label: "Overview", icon: LayoutDashboard, id: "overview" },
    { label: "Takım", icon: Users, id: "team" },
    { label: "Duyurular", icon: Bell, id: "announcements" },
    { label: "Belgeler", icon: FileText, id: "documents" },
];

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState("overview");
    const countdown = useCountdown("2026-05-15T18:00:00");

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex gap-8">
                {/* Sidebar */}
                <aside className="hidden w-56 shrink-0 lg:block">
                    <nav className="sticky top-24 space-y-1">
                        {SIDEBAR_ITEMS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${activeTab === item.id
                                            ? "bg-hack-red/10 text-hack-red font-medium"
                                            : "text-muted-foreground hover:bg-hack-surface-light hover:text-foreground"
                                        }`}
                                >
                                    <Icon className="h-4 w-4" />
                                    {item.label}
                                </button>
                            );
                        })}
                    </nav>
                </aside>

                {/* Mobile Tab Bar */}
                <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-hack-border bg-hack-surface/90 backdrop-blur-xl p-2 lg:hidden">
                    {SIDEBAR_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`flex flex-col items-center gap-1 rounded-lg px-3 py-2 text-xs transition-colors ${activeTab === item.id
                                        ? "text-hack-red"
                                        : "text-muted-foreground"
                                    }`}
                            >
                                <Icon className="h-5 w-5" />
                                {item.label}
                            </button>
                        );
                    })}
                </div>

                {/* Main Content */}
                <main className="flex-1 min-w-0 pb-20 lg:pb-0">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <h1 className="text-2xl font-bold sm:text-3xl">Dashboard</h1>
                        <p className="mt-1 text-muted-foreground">
                            Hoş geldin, {MOCK_TEAM.members[0].name}
                        </p>
                    </motion.div>

                    {activeTab === "overview" && (
                        <div className="space-y-6">
                            {/* Status Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="rounded-3xl border border-green-500/20 bg-green-500/5 p-6"
                            >
                                <div className="flex items-center gap-3">
                                    <CheckCircle2 className="h-6 w-6 text-green-500" />
                                    <div>
                                        <h2 className="text-lg font-semibold text-green-400">
                                            Başvurun Alındı ✅
                                        </h2>
                                        <p className="text-sm text-muted-foreground">
                                            Takım &quot;{MOCK_TEAM.name}&quot; başarıyla kayıt oldu. Ön seçim
                                            sonuçları 10 Mayıs&apos;ta açıklanacak.
                                        </p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Summary + Countdown Grid */}
                            <div className="grid gap-6 md:grid-cols-2">
                                {/* Application Summary */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="rounded-3xl border border-hack-border bg-hack-surface/40 p-6"
                                >
                                    <h3 className="mb-4 text-sm font-medium text-muted-foreground uppercase tracking-wider">
                                        Başvuru Özeti
                                    </h3>
                                    <div className="space-y-3">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Takım</span>
                                            <span className="font-medium">{MOCK_TEAM.name}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Tema</span>
                                            <Badge variant="secondary" className="rounded-lg">
                                                {MOCK_TEAM.theme}
                                            </Badge>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Üye Sayısı</span>
                                            <span className="font-medium">
                                                {MOCK_TEAM.members.length}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Durum</span>
                                            <Badge className="rounded-lg bg-green-500/10 text-green-400 border-green-500/20">
                                                Onaylandı
                                            </Badge>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Countdown */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="rounded-3xl border border-hack-border bg-hack-surface/40 p-6"
                                >
                                    <h3 className="mb-4 text-sm font-medium text-muted-foreground uppercase tracking-wider">
                                        Etkinliğe Kalan Süre
                                    </h3>
                                    <div className="grid grid-cols-3 gap-3">
                                        {[
                                            { value: countdown.days, label: "Gün" },
                                            { value: countdown.hours, label: "Saat" },
                                            { value: countdown.minutes, label: "Dakika" },
                                        ].map((item) => (
                                            <div
                                                key={item.label}
                                                className="flex flex-col items-center rounded-2xl border border-hack-border bg-hack-charcoal/50 p-3"
                                            >
                                                <span className="text-2xl font-bold tabular-nums">
                                                    {String(item.value).padStart(2, "0")}
                                                </span>
                                                <span className="mt-1 text-xs text-muted-foreground">
                                                    {item.label}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-2">
                                            <CalendarDays className="h-4 w-4 text-hack-red" />
                                            15–17 Mayıs 2026
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="h-4 w-4 text-hack-gold" />
                                            Kayseri Kongre Merkezi
                                        </div>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Mentorship */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="rounded-3xl border border-hack-border bg-hack-surface/40 p-6"
                            >
                                <h3 className="mb-4 text-sm font-medium text-muted-foreground uppercase tracking-wider">
                                    Mentörlük Seansları
                                </h3>
                                <div className="space-y-3">
                                    {MENTOR_SLOTS.map((slot) => (
                                        <div
                                            key={slot.id}
                                            className="flex items-center justify-between rounded-2xl border border-hack-border bg-hack-charcoal/30 p-4"
                                        >
                                            <div>
                                                <p className="text-sm font-medium">{slot.mentor}</p>
                                                <p className="text-xs text-muted-foreground">
                                                    {slot.expertise}
                                                </p>
                                                <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                                                    <Clock className="h-3 w-3" />
                                                    {slot.date} • {slot.time}
                                                </div>
                                            </div>
                                            <Button
                                                size="sm"
                                                disabled={!slot.available}
                                                className={`rounded-xl text-xs ${slot.available
                                                        ? "bg-hack-red hover:bg-hack-red-light text-white"
                                                        : "bg-hack-surface-light text-muted-foreground"
                                                    }`}
                                            >
                                                {slot.available ? "Rezerve Et" : "Dolu"}
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Recent Announcements */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="rounded-3xl border border-hack-border bg-hack-surface/40 p-6"
                            >
                                <h3 className="mb-4 text-sm font-medium text-muted-foreground uppercase tracking-wider">
                                    Son Duyurular
                                </h3>
                                <div className="space-y-3">
                                    {ANNOUNCEMENTS.slice(0, 3).map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-start gap-3 rounded-2xl border border-hack-border bg-hack-charcoal/30 p-4"
                                        >
                                            <div
                                                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.type === "warning"
                                                        ? "bg-hack-gold/10 text-hack-gold"
                                                        : item.type === "success"
                                                            ? "bg-green-500/10 text-green-500"
                                                            : "bg-blue-500/10 text-blue-500"
                                                    }`}
                                            >
                                                {item.type === "warning" ? (
                                                    <AlertTriangle className="h-4 w-4" />
                                                ) : (
                                                    <Info className="h-4 w-4" />
                                                )}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium">{item.title}</p>
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    {item.content}
                                                </p>
                                                <p className="text-xs text-muted-foreground mt-2">
                                                    {item.date}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    )}

                    {activeTab === "team" && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="rounded-3xl border border-hack-border bg-hack-surface/40 p-6"
                        >
                            <h3 className="mb-6 text-lg font-semibold">Takım Üyeleri</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-hack-border text-left text-muted-foreground">
                                            <th className="pb-3 font-medium">İsim</th>
                                            <th className="pb-3 font-medium">Rol</th>
                                            <th className="pb-3 font-medium">E-posta</th>
                                            <th className="pb-3 font-medium">Şehir</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {MOCK_TEAM.members.map((member) => (
                                            <tr
                                                key={member.email}
                                                className="border-b border-hack-border/50"
                                            >
                                                <td className="py-4 font-medium">{member.name}</td>
                                                <td className="py-4 text-muted-foreground">
                                                    {member.role}
                                                </td>
                                                <td className="py-4 text-muted-foreground">
                                                    {member.email}
                                                </td>
                                                <td className="py-4 text-muted-foreground">
                                                    {member.city}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === "announcements" && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-4"
                        >
                            <h3 className="text-lg font-semibold">Tüm Duyurular</h3>
                            {ANNOUNCEMENTS.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-start gap-3 rounded-3xl border border-hack-border bg-hack-surface/40 p-6"
                                >
                                    <div
                                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.type === "warning"
                                                ? "bg-hack-gold/10 text-hack-gold"
                                                : item.type === "success"
                                                    ? "bg-green-500/10 text-green-500"
                                                    : "bg-blue-500/10 text-blue-500"
                                            }`}
                                    >
                                        {item.type === "warning" ? (
                                            <AlertTriangle className="h-5 w-5" />
                                        ) : (
                                            <Info className="h-5 w-5" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="font-medium">{item.title}</p>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            {item.content}
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-2">
                                            {item.date}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === "documents" && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="rounded-3xl border border-hack-border bg-hack-surface/40 p-6"
                        >
                            <h3 className="mb-4 text-lg font-semibold">Belgeler</h3>
                            <div className="space-y-3">
                                {[
                                    { name: "Katılımcı Kılavuzu.pdf", size: "2.4 MB" },
                                    { name: "Hackathon Kuralları.pdf", size: "1.1 MB" },
                                    { name: "API Dokümantasyonu.pdf", size: "3.8 MB" },
                                    { name: "Sunum Şablonu.pptx", size: "5.2 MB" },
                                ].map((doc) => (
                                    <div
                                        key={doc.name}
                                        className="flex items-center justify-between rounded-2xl border border-hack-border bg-hack-charcoal/30 p-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <FileText className="h-5 w-5 text-muted-foreground" />
                                            <div>
                                                <p className="text-sm font-medium">{doc.name}</p>
                                                <p className="text-xs text-muted-foreground">
                                                    {doc.size}
                                                </p>
                                            </div>
                                        </div>
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            className="rounded-xl border-hack-border text-xs"
                                        >
                                            İndir
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </main>
            </div>
        </div>
    );
}
