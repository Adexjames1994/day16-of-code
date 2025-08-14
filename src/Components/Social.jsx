import React from "react";
import { motion } from "framer-motion";
import image1 from "../assets/one.jpg";
import image2 from "../assets/two.jpg";
import image3 from "../assets/three.jpg";
import image4 from "../assets/four.jpg";

const Social = () => {
  return (
    <motion.div
      className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 py-10 items-center bg-gray-50 rounded-xl shadow-sm"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Text Section */}
      <motion.div
        className="w-full md:ml-12"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h1 className="text-2xl font-bold mb-3 text-gray-900">
          We're Social 🌍
        </h1>
        <p className="text-sm text-gray-700 mb-4 leading-relaxed">
          Join our community of skincare enthusiasts who know a great skincare
          routine goes a long way.
        </p>
        <motion.button
          className="bg-black text-white px-6 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Find us on social media
          <span>&rarr;</span>
        </motion.button>
      </motion.div>

      {/* Images Section */}
      <motion.div
        className="grid grid-cols-2 gap-4 mt-6 md:mt-0 md:col-span-2 lg:col-span-1 justify-center ml-8"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
      >
        {[image1, image2, image3, image4].map((img, index) => (
          <motion.img
            key={index}
            src={img}
            alt="social"
            className="w-28 h-28 object-cover rounded-lg shadow-md"
            whileHover={{ scale: 1.1, rotate: 2 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Social;
