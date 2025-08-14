import React from "react";

const Navbar = () => (
  <nav className="bg-white shadow-md py-4 fixed top-0 w-full z-10">
    <div className="max-w-6xl mx-auto flex items-center justify-between px-4">
      <div className="text-2xl font-bold font-serif text-black">SkinProducts</div>
      <ul className="flex gap-6 text-md font-semibold">
        <li><a href="#" className="hover:text-red-500">Home</a></li>
        <li><a href="#" className="hover:text-red-500">Best Selling</a></li>
        <li><a href="#" className="hover:text-red-500">Treatment</a></li>
        <li><a href="#" className="hover:text-red-500">Moisturized</a></li>
        <li><a href="#" className="hover:text-red-500">Contact</a></li>
      </ul>
    </div>
  </nav>
);

export default Navbar;