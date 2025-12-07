"use client";

import dynamic from "next/dynamic";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import GameModes from "@/components/header/GameModes";
import GameFeatures from "@/components/header/GameFeatures";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const FloatingIcons = dynamic(
  () => import("@/components/common/FloatingIcons"),
  {
    ssr: false,
  }
);

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white font-inter overflow-hidden relative">
      <FloatingIcons />
      <Header />

      <main className="pt-24">
        {/* HERO */}
        <section className="relative text-center px-6 py-28">
          <motion.h1 className="text-5xl md:text-7xl font-bold neon-text">
            Predict Smarter.
            <span className="text-[#FFB800]"> Win Bigger.</span>
          </motion.h1>

          <p className="mt-4 text-gray-300 text-lg">
            A neon-powered cricket gaming experience.
          </p>

          <Link
            href="/auth/login"
            className="mt-8 inline-flex px-8 py-4 
      bg-gradient-to-r from-[#FFB800] to-[#FF7A00]
      text-black rounded-xl text-lg font-semibold neon-button
      shadow-[0_0_15px_#FFB80088]"
          >
            Start Predicting <ArrowRight className="ml-2" />
          </Link>
        </section>

        <GameModes />
        <GameFeatures />
      </main>

      <Footer />
    </div>
  );
}
