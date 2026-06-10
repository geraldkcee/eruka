import { useRef } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";

function HeroSection() {
  const audioRef = useRef(null);

  const startExperience = async () => {
    if (!audioRef.current) return;

    try {
      await audioRef.current.play();
    } catch (error) {
      console.warn("Audio playback failed:", error);
    }

    confetti({
      particleCount: 200,
      spread: 180,
      origin: { y: 0.6 },
    });

    document.getElementById("letter")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen">
      <audio
        ref={audioRef}
        src="/Johnny-Drille-How-Are-You-My-Friend.mp3"
        preload="auto"
      />

      <img
        src="/photos/hero.jpg"
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-8xl font-black"
        >
          HAPPY
          <br />
          BIRTHDAY 🎉
        </motion.h1>

        <p className="mt-6 text-lg md:text-2xl text-gray-300">
          To My Amazing Friend
        </p>

        <button
          onClick={startExperience}
          className="mt-10 bg-yellow-500 text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition"
        >
          Begin Journey →
        </button>
      </div>
    </section>
  );
}

export default HeroSection;
