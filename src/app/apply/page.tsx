"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { THEMES } from "@/lib/data";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    Users,
    User,
    Lightbulb,
    CheckCircle2,
} from "lucide-react";

const STEPS = [
    { title: "Takım Bilgileri", icon: Users },
    { title: "Üye Bilgileri", icon: User },
    { title: "Tema Seçimi", icon: Lightbulb },
    { title: "Onay", icon: CheckCircle2 },
];

interface FormErrors {
    [key: string]: string;
}

export default function ApplyPage() {
    const [step, setStep] = useState(0);
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitted, setSubmitted] = useState(false);

    // Form state
    const [teamName, setTeamName] = useState("");
    const [leaderName, setLeaderName] = useState("");
    const [leaderEmail, setLeaderEmail] = useState("");
    const [leaderPhone, setLeaderPhone] = useState("");
    const [city, setCity] = useState("");
    const [teamSize, setTeamSize] = useState("3");
    const [selectedTheme, setSelectedTheme] = useState("");
    const [projectIdea, setProjectIdea] = useState("");
    const [kvkk, setKvkk] = useState(false);

    const validateStep = (s: number): boolean => {
        const newErrors: FormErrors = {};

        if (s === 0) {
            if (!teamName.trim()) newErrors.teamName = "Takım adı zorunludur";
            if (!leaderName.trim()) newErrors.leaderName = "Lider adı zorunludur";
            if (!leaderEmail.trim()) newErrors.leaderEmail = "E-posta zorunludur";
            else if (!/\S+@\S+\.\S+/.test(leaderEmail))
                newErrors.leaderEmail = "Geçerli bir e-posta girin";
            if (!leaderPhone.trim()) newErrors.leaderPhone = "Telefon zorunludur";
            if (!city.trim()) newErrors.city = "Şehir zorunludur";
        }

        if (s === 2) {
            if (!selectedTheme) newErrors.theme = "Bir tema seçmelisiniz";
            if (!projectIdea.trim()) newErrors.projectIdea = "Proje fikri zorunludur";
        }

        if (s === 3) {
            if (!kvkk) newErrors.kvkk = "KVKK onayı zorunludur";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validateStep(step)) {
            setStep((s) => Math.min(s + 1, 3));
        }
    };

    const handleBack = () => setStep((s) => Math.max(s - 1, 0));

    const handleSubmit = () => {
        if (validateStep(3)) {
            setSubmitted(true);
        }
    };

    if (submitted) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md text-center"
                >
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10">
                        <CheckCircle2 className="h-10 w-10 text-green-500" />
                    </div>
                    <h1 className="text-3xl font-bold">Başvurunuz Alındı!</h1>
                    <p className="mt-4 text-muted-foreground">
                        Ekibiniz &quot;{teamName}&quot; başarıyla kayıt oldu. Sonuçlar e-posta
                        ile bildirilecektir.
                    </p>
                    <Button
                        asChild
                        className="mt-8 bg-hack-red hover:bg-hack-red-light text-white rounded-2xl px-8"
                    >
                        <a href="/dashboard">Dashboard&apos;a Git</a>
                    </Button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12 text-center"
            >
                <h1 className="text-3xl font-bold sm:text-4xl">
                    Hackathon <span className="gradient-text">Başvurusu</span>
                </h1>
                <p className="mt-3 text-muted-foreground">
                    Ekibini oluştur ve başvurunu tamamla.
                </p>
            </motion.div>

            {/* Step Indicator */}
            <div className="mb-12 flex items-center justify-center gap-2">
                {STEPS.map((s, i) => {
                    const Icon = s.icon;
                    const isActive = i === step;
                    const isDone = i < step;
                    return (
                        <div key={s.title} className="flex items-center gap-2">
                            <div
                                className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-medium transition-all ${isActive
                                        ? "border-hack-red bg-hack-red text-white"
                                        : isDone
                                            ? "border-green-500 bg-green-500/10 text-green-500"
                                            : "border-hack-border bg-hack-surface text-muted-foreground"
                                    }`}
                            >
                                {isDone ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                            </div>
                            <span
                                className={`hidden text-sm sm:block ${isActive ? "text-foreground font-medium" : "text-muted-foreground"
                                    }`}
                            >
                                {s.title}
                            </span>
                            {i < STEPS.length - 1 && (
                                <div
                                    className={`mx-2 h-px w-6 sm:w-12 ${isDone ? "bg-green-500" : "bg-hack-border"
                                        }`}
                                />
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Form Steps */}
            <div className="rounded-3xl border border-hack-border bg-hack-surface/40 backdrop-blur-sm p-8">
                <AnimatePresence mode="wait">
                    {step === 0 && (
                        <motion.div
                            key="step-0"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div>
                                <Label htmlFor="teamName">Takım Adı *</Label>
                                <Input
                                    id="teamName"
                                    value={teamName}
                                    onChange={(e) => setTeamName(e.target.value)}
                                    placeholder="Takımınızın adını girin"
                                    className="mt-2 rounded-xl bg-hack-charcoal/50 border-hack-border"
                                />
                                {errors.teamName && (
                                    <p className="mt-1 text-sm text-red-400">{errors.teamName}</p>
                                )}
                            </div>
                            <div className="grid gap-6 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="leaderName">Takım Lideri Adı *</Label>
                                    <Input
                                        id="leaderName"
                                        value={leaderName}
                                        onChange={(e) => setLeaderName(e.target.value)}
                                        placeholder="Ad Soyad"
                                        className="mt-2 rounded-xl bg-hack-charcoal/50 border-hack-border"
                                    />
                                    {errors.leaderName && (
                                        <p className="mt-1 text-sm text-red-400">{errors.leaderName}</p>
                                    )}
                                </div>
                                <div>
                                    <Label htmlFor="leaderEmail">E-posta *</Label>
                                    <Input
                                        id="leaderEmail"
                                        type="email"
                                        value={leaderEmail}
                                        onChange={(e) => setLeaderEmail(e.target.value)}
                                        placeholder="ornek@email.com"
                                        className="mt-2 rounded-xl bg-hack-charcoal/50 border-hack-border"
                                    />
                                    {errors.leaderEmail && (
                                        <p className="mt-1 text-sm text-red-400">{errors.leaderEmail}</p>
                                    )}
                                </div>
                            </div>
                            <div className="grid gap-6 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="leaderPhone">Telefon *</Label>
                                    <Input
                                        id="leaderPhone"
                                        type="tel"
                                        value={leaderPhone}
                                        onChange={(e) => setLeaderPhone(e.target.value)}
                                        placeholder="05XX XXX XXXX"
                                        className="mt-2 rounded-xl bg-hack-charcoal/50 border-hack-border"
                                    />
                                    {errors.leaderPhone && (
                                        <p className="mt-1 text-sm text-red-400">{errors.leaderPhone}</p>
                                    )}
                                </div>
                                <div>
                                    <Label htmlFor="city">Şehir *</Label>
                                    <Input
                                        id="city"
                                        value={city}
                                        onChange={(e) => setCity(e.target.value)}
                                        placeholder="Şehriniz"
                                        className="mt-2 rounded-xl bg-hack-charcoal/50 border-hack-border"
                                    />
                                    {errors.city && (
                                        <p className="mt-1 text-sm text-red-400">{errors.city}</p>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 1 && (
                        <motion.div
                            key="step-1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div>
                                <Label htmlFor="teamSize">Ekip Boyutu</Label>
                                <div className="mt-3 flex gap-3">
                                    {["2", "3", "4", "5"].map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setTeamSize(size)}
                                            className={`flex h-12 w-12 items-center justify-center rounded-xl border text-sm font-medium transition-all ${teamSize === size
                                                    ? "border-hack-red bg-hack-red/10 text-hack-red"
                                                    : "border-hack-border bg-hack-charcoal/50 text-muted-foreground hover:border-hack-red/30"
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <p className="text-sm text-muted-foreground">
                                    Ekip üyelerini hackathon öncesinde Dashboard üzerinden
                                    ekleyebilirsiniz. Şimdilik lider bilgileri yeterlidir.
                                </p>
                                {Array.from({ length: parseInt(teamSize) - 1 }).map((_, i) => (
                                    <div
                                        key={i}
                                        className="rounded-2xl border border-dashed border-hack-border p-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-hack-surface-light text-xs text-muted-foreground">
                                                {i + 2}
                                            </div>
                                            <Input
                                                placeholder={`Üye ${i + 2} Adı (opsiyonel)`}
                                                className="rounded-xl bg-hack-charcoal/50 border-hack-border"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step-2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div>
                                <Label>Tema Seçimi *</Label>
                                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                                    {THEMES.map((theme) => {
                                        const Icon = theme.icon;
                                        return (
                                            <button
                                                key={theme.id}
                                                onClick={() => setSelectedTheme(theme.id)}
                                                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${selectedTheme === theme.id
                                                        ? "border-hack-red bg-hack-red/5"
                                                        : "border-hack-border bg-hack-charcoal/30 hover:border-hack-red/30"
                                                    }`}
                                            >
                                                <div
                                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${selectedTheme === theme.id
                                                            ? "bg-hack-red text-white"
                                                            : "bg-hack-surface-light text-muted-foreground"
                                                        }`}
                                                >
                                                    <Icon className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-foreground">
                                                        {theme.title}
                                                    </p>
                                                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                                                        {theme.description}
                                                    </p>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                                {errors.theme && (
                                    <p className="mt-2 text-sm text-red-400">{errors.theme}</p>
                                )}
                            </div>

                            <div>
                                <Label htmlFor="projectIdea">Kısa Proje Fikri *</Label>
                                <Textarea
                                    id="projectIdea"
                                    value={projectIdea}
                                    onChange={(e) => setProjectIdea(e.target.value)}
                                    placeholder="Projenizi kısaca açıklayın (en az 50 karakter)..."
                                    rows={4}
                                    className="mt-2 rounded-xl bg-hack-charcoal/50 border-hack-border resize-none"
                                />
                                {errors.projectIdea && (
                                    <p className="mt-1 text-sm text-red-400">
                                        {errors.projectIdea}
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step-3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h3 className="text-lg font-semibold">Başvuru Özeti</h3>

                            <div className="space-y-4 rounded-2xl border border-hack-border bg-hack-charcoal/30 p-6">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Takım Adı</span>
                                    <span className="font-medium">{teamName || "—"}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Lider</span>
                                    <span className="font-medium">{leaderName || "—"}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">E-posta</span>
                                    <span className="font-medium">{leaderEmail || "—"}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Şehir</span>
                                    <span className="font-medium">{city || "—"}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Ekip Boyutu</span>
                                    <span className="font-medium">{teamSize} kişi</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Tema</span>
                                    <span className="font-medium">
                                        {THEMES.find((t) => t.id === selectedTheme)?.title || "—"}
                                    </span>
                                </div>
                            </div>

                            {projectIdea && (
                                <div className="rounded-2xl border border-hack-border bg-hack-charcoal/30 p-6">
                                    <p className="text-sm text-muted-foreground mb-2">Proje Fikri</p>
                                    <p className="text-sm">{projectIdea}</p>
                                </div>
                            )}

                            <div className="flex items-start gap-3">
                                <Checkbox
                                    id="kvkk"
                                    checked={kvkk}
                                    onCheckedChange={(checked) => setKvkk(checked === true)}
                                    className="mt-0.5"
                                />
                                <Label htmlFor="kvkk" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                                    KVKK kapsamında kişisel verilerimin işlenmesini kabul
                                    ediyorum. Verilerim yalnızca hackathon organizasyonu
                                    kapsamında kullanılacaktır.
                                </Label>
                            </div>
                            {errors.kvkk && (
                                <p className="text-sm text-red-400">{errors.kvkk}</p>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Navigation */}
                <div className="mt-10 flex items-center justify-between">
                    <Button
                        variant="outline"
                        onClick={handleBack}
                        disabled={step === 0}
                        className="rounded-xl border-hack-border bg-transparent hover:bg-hack-surface-light"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Geri
                    </Button>

                    {step < 3 ? (
                        <Button
                            onClick={handleNext}
                            className="bg-hack-red hover:bg-hack-red-light text-white rounded-xl px-8"
                        >
                            İleri
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    ) : (
                        <Button
                            onClick={handleSubmit}
                            className="bg-hack-red hover:bg-hack-red-light text-white rounded-xl px-8"
                        >
                            Başvuruyu Gönder
                            <Check className="ml-2 h-4 w-4" />
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
