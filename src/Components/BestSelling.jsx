import React from "react";
import { motion } from "framer-motion";
import image1 from "../assets/cleanser1.jpg";
import image2 from "../assets/cleanser2.jpg";
import image3 from "../assets/cleanser3.jpg";

const best = [
  {
    id: 1,
    image: image1,
    desc: "PROTECT AND MOISTURIZES",
    name: "Oat Cleansing Balm",
    price: "$20",
  },
  {
    id: 2,
    image: image2,
    desc: "REDUCE BLACKHEAD",
    name: "Calycilic Acid Cleanser",
    price: "$40",
  },
  {
    id: 3,
    image: image3,
    desc: "REMOVE MAKE-UP",
    name: "Oli and Water Cleanser",
    price: "$20",
  },
];

const BestSelling = () => {
  return (
    <motion.div
      className="mt-10"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.h2
        className="text-[24px] font-serif font-bold text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Best Selling Cleansers
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto sm:max-w-xl md:max-w-4xl mt-6">
        {best.map((item, index) => (
          <motion.div
            key={item.id}
            className="border p-4 rounded-lg text-center cursor-pointer bg-white shadow-md hover:shadow-xl transition"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.img
              src={item.image}
              alt={item.name}
              className="w-full h-35 object-cover mb-2 rounded-lg"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 200 }}
            />
            <p className="text-sm text-gray-600">{item.desc}</p>
            <h3 className="text-lg font-bold mt-1">{item.name}</h3>
            <p className="text-md text-green-600">{item.price}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default BestSelling;
