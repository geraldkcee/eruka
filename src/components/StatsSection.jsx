function StatsSection() {
  return (
    <section className="py-24 px-6">
      <h2 className="text-center text-5xl font-bold mb-14">
        Legendary Stats ⚡
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <div className="bg-zinc-900 p-8 rounded-3xl text-center">
          <h3 className="text-5xl font-black text-yellow-500">∞</h3>
          <p className="mt-3">Motivation Given</p>
        </div>

        <div className="bg-zinc-900 p-8 rounded-3xl text-center">
          <h3 className="text-5xl font-black text-yellow-500">100%</h3>
          <p className="mt-3">Real Friendship</p>
        </div>

        <div className="bg-zinc-900 p-8 rounded-3xl text-center">
          <h3 className="text-5xl font-black text-yellow-500">🏆</h3>
          <p className="mt-3">Champion Status</p>
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
