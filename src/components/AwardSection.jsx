import confetti from "canvas-confetti";

function AwardSection() {
  const celebrate = () => {
    confetti({
      particleCount: 300,
      spread: 200,
    });
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto border-2 border-yellow-500 rounded-3xl p-12 text-center">
        <h2 className="text-6xl font-black text-yellow-500">🏆</h2>

        <h3 className="text-4xl font-bold mt-6">Official Appreciation Award</h3>

        <p className="mt-8 text-xl text-gray-300">
          Awarded For Being An Amazing Friend, Supporter And Inspiration and
          before i forget a simp 😂.
        </p>

        <button
          onClick={celebrate}
          className="mt-10 bg-yellow-500 text-black px-8 py-4 rounded-full font-bold"
        >
          Celebrate 🎉
        </button>
      </div>
    </section>
  );
}

export default AwardSection;
