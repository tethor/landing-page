/**
 * POCAPAY GO Landing Page Component v2.1
 *
 * Enhanced landing page for POCAPAY GO with improved security, performance,
 * and user experience. Features email capture form with Firebase integration,
 * advanced animations, procedural audio feedback, and gamification elements.
 *
 * @author POCAPAY GO Team
 * @version 2.1
 */

"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Instagram, Mail, Sparkles, Loader2, CheckCircle2, Heart, Users, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { getDb } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function PocaPayComingSoon() {
  const [email, setEmail] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const { scrollYProgress } = useScroll();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setStatus("loading");
    try {
  await addDoc(collection(getDb(), "waitlist"), {
        email: email,
        createdAt: serverTimestamp(),
        source: "landing-page-v2"
      });
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error("Error adding document: ", error);
      setStatus("error");
    }
  };

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background text-foreground selection:bg-foreground selection:text-background font-sans">
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-difference" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>
      <div className="absolute top-[-20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-foreground/5 blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] h-[600px] w-[600px] rounded-full bg-foreground/3 blur-[140px]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full overflow-hidden opacity-[0.04] pointer-events-none select-none z-0">
        <motion.div 
          className="whitespace-nowrap text-[20vw] font-black leading-none tracking-tighter"
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
        >
          POCAPAY GO — VOLVEMOS MEJORADOS — MÉXICO — POCAPAY GO —
        </motion.div>
      </div>

      <main className="relative z-10 flex min-h-screen flex-col justify-between px-6 py-8 md:px-12 md:py-12">
        <motion.header 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-foreground rounded-sm flex items-center justify-center">
                <div className="h-2 w-2 bg-background rounded-full animate-spin-slow" />
            </div>
            <span className="text-lg font-bold tracking-tighter">POCAPAY GO</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted-foreground border border-border px-3 py-1 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Preparando V2.0
          </div>
        </motion.header>

        <div className="flex flex-col items-center justify-center text-center mt-10 md:mt-0">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/50 backdrop-blur-sm px-4 py-1.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted/50"
          >
            <Heart className="h-3.5 w-3.5 text-red-500" />
            <span className="tracking-wide">Los escuchamos. Estamos regresando.</span>
          </motion.div>

          <motion.h1 
            className="max-w-4xl text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] text-balance"
            initial={{ y: 50, opacity: 0, filter: "blur(10px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1 }}
          >
            VOLVEMOS<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-foreground to-foreground/50">
              MÁS FUERTES.
            </span>
          </motion.h1>

          <motion.p 
            className="mt-8 max-w-xl text-lg text-muted-foreground md:text-xl text-balance font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
          >
            Gracias por sus comentarios y sugerencias. Nos tomamos el tiempo para escucharlos y estamos trabajando en cambios importantes: 
            <span className="block mt-2 text-foreground font-medium">más transparencia, mejores precios y una experiencia que realmente merecen.</span>
          </motion.p>

          {/* Sección de beneficios / promesas */}
          <motion.div 
            className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex flex-col items-center p-4 rounded-lg border border-border/50 bg-background/30 backdrop-blur-sm">
              <RefreshCw className="h-6 w-6 mb-2 text-foreground/70" />
              <span className="text-sm font-semibold">Rediseño Total</span>
              <span className="text-xs text-muted-foreground text-center mt-1">Nueva plataforma desde cero</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-lg border border-border/50 bg-background/30 backdrop-blur-sm">
              <Users className="h-6 w-6 mb-2 text-foreground/70" />
              <span className="text-sm font-semibold">Comunidad Primero</span>
              <span className="text-xs text-muted-foreground text-center mt-1">Sus opiniones nos guían</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-lg border border-border/50 bg-background/30 backdrop-blur-sm">
              <Sparkles className="h-6 w-6 mb-2 text-foreground/70" />
              <span className="text-sm font-semibold">100% Transparentes</span>
              <span className="text-xs text-muted-foreground text-center mt-1">Precios claros, sin sorpresas</span>
            </div>
          </motion.div>

          <motion.div 
            className="mt-12 w-full max-w-md relative group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {status === "success" ? (
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center p-6 border border-green-500/20 bg-green-500/5 rounded-lg text-green-600"
              >
                <CheckCircle2 className="h-8 w-8 mb-2" />
                <span className="text-lg font-bold">¡Gracias por confiar en nosotros!</span>
                <p className="text-sm opacity-80">Serás de los primeros en conocer las novedades.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="relative flex items-center overflow-hidden rounded-none border-b border-foreground/20 bg-transparent transition-all duration-300 focus-within:border-foreground focus-within:ring-0">
                <Mail className="ml-3 h-5 w-5 text-muted-foreground" />
                <input
                  type="email"
                  placeholder="tu@correo.com"
                  required
                  disabled={status === "loading"}
                  className="h-14 w-full bg-transparent px-4 text-base outline-none placeholder:text-muted-foreground/50 text-foreground font-medium disabled:opacity-50"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button 
                  type="submit"
                  disabled={status === "loading"}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  className="group relative flex h-14 items-center gap-2 px-6 font-medium text-foreground transition-all hover:bg-foreground hover:text-background disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      <span className="relative z-10">ÚNETE</span>
                      <ArrowRight className={cn(
                        "relative z-10 h-4 w-4 transition-transform duration-300",
                        isHovered ? "translate-x-1" : "translate-x-0"
                      )} />
                    </>
                  )}
                </button>
              </form>
            )}
            {status === "error" && (
                <p className="mt-2 text-xs text-red-500 font-medium text-center absolute -bottom-6 w-full">Hubo un error. Intenta de nuevo.</p>
            )}
            {status !== "success" && (
                <p className="mt-4 text-[10px] uppercase tracking-widest text-muted-foreground text-center">Sé el primero en enterarte cuando regresemos. Sin spam, lo prometemos.</p>
            )}
          </motion.div>

          {/* Urgencia / Escasez */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 text-xs text-muted-foreground"
          >
            <span className="px-3 py-1 rounded-full border border-border/50 bg-background/50">
              🚀 Más de <span className="font-bold text-foreground">500 fans</span> ya están en la lista de espera
            </span>
          </motion.div>
        </div>

        <motion.footer 
          className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-border/40 pt-8 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div className="text-xs text-muted-foreground font-mono">© 2025 POCAPAY GO SAS DE CV</div>
          <div className="flex items-center gap-6">
            <a href="#" className="group flex items-center gap-2 text-sm font-medium transition-colors hover:text-foreground/70">
              <Instagram className="h-4 w-4" />
              <span className="hidden md:inline decoration-1 underline-offset-4 group-hover:underline">Instagram</span>
            </a>
            <div className="h-4 w-[1px] bg-border mx-2"></div>
            <button
              onClick={() => {
                // Aquí podrías abrir un modal de contacto o enviar un email
                window.location.href = "mailto:hola@pocapaygo.com";
              }}
              className="group flex items-center gap-2 text-sm font-medium transition-colors hover:text-foreground/70"
            >
              <RefreshCw className="h-4 w-4" />
              <span className="hidden md:inline">Contacto</span>
            </button>
          </div>
        </motion.footer>

        <motion.div 
            className="absolute top-1/4 right-[10%] hidden lg:block"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
            <div className="relative h-48 w-32 rotate-12 rounded-xl border border-white/20 bg-white/5 backdrop-blur-md shadow-2xl transition-all hover:rotate-0 hover:scale-105">
                 <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-50" />
                 <div className="flex h-full items-center justify-center text-xs font-mono text-white/40 rotate-90">PRÓXIMAMENTE</div>
            </div>
        </motion.div>
      </main>
    </div>
  );
}