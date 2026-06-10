import { motion } from "framer-motion";

function LetterSection() {
  return (
    <section id="letter" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="bg-zinc-900 border border-yellow-500 rounded-3xl p-10"
      >
        <h2 className="text-4xl font-bold mb-8">A Letter To You ❤️</h2>

        <p className="text-lg leading-9 text-gray-300">
          Happy Birthday brother.
          <br />
          <br />
          Thank you for motivating me throughout my web development journey.
          <br />
          <br />
          There were moments when learning became difficult, but your
          encouragement helped me keep going, you bought fuel for me to get on a
          call with Jakub. Thanks ma guy.
          <br />
          <br />
          This small website is my way of saying thank you.
          <br />
          <br />I appreciate you and wish you many more years of success,
          happiness, and greatness.
        </p>
      </motion.div>
    </section>
  );
}

export default LetterSection;
