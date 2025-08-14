import React from "react";

const Footer = () => (
  <footer className="bg-black text-white py-6 mt-12">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-4">
      <p className="text-sm">&copy; {new Date().getFullYear()} TheRealJegAde. All rights reserved.</p>
      <div className="flex gap-4 mt-2 md:mt-0">
        <a href="#" className="hover:underline">Privacy Policy</a>
        <a href="#" className="hover:underline">Terms of Service</a>
        <a href="#" className="hover:underline">Contact</a>
      </div>
    </div>
  </footer>
);

export default Footer;