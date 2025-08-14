import React from "react";
import image1 from "../assets/moist1.jpg";
import image2 from "../assets/moist2.jpg";
import image3 from "../assets/moist3.jpg";
import { motion } from "framer-motion";

const best = [
  {
    id: 1,
    image: image1,
    desc: "SMOOTH SKIN TEXTURE",
    name: "Rosehip Oil",
    price: "$30",
  },
  {
    id: 2,
    image: image2,
    desc: "KEEP THE SKIN HEALTHY",
    name: "Turmeric Moisturizer",
    price: "$40",
  },
  {
    id: 3,
    image: image3,
    desc: "HELPS REDUCE WRINKLES",
    name: "Peptide Moisturizer",
    price: "$30",
  },
];

const Moisturized = () => {
  return (
    <motion.div
      className="mt-10 px-4"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Title */}
      <motion.h2
        className="text-[28px] font-serif font-bold text-center mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        For Moisturized Skin
      </motion.h2>

      {/* Grid of cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto sm:max-w-xl md:max-w-4xl mt-6">
        {best.map((item, index) => (
          <motion.div
            key={item.id}
            className="border p-4 rounded-xl text-center cursor-pointer bg-white shadow-md hover:shadow-xl transition"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            {/* Product image */}
            <motion.img
              src={item.image}
              alt={item.name}
              className="w-full h-40 object-cover mb-3 rounded-lg"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 200 }}
            />
            {/* Description */}
            <p className="text-sm text-gray-500 italic">{item.desc}</p>
            <h3 className="text-lg font-bold mt-2">{item.name}</h3>
            <p className="text-md text-green-600 font-semibold">{item.price}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Moisturized;
