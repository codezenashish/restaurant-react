import React from "react";
import { LoginBtn, ProfileIcon } from "../index";
import { MdOutlineShoppingCart } from "react-icons/md";
import { CiGrid41 } from "react-icons/ci";

const navItems = [
  { id: 1, name: "home" },
  { id: 2, name: "menu" },
  { id: 3, name: "about as" },
  { id: 4, name: "order online" },
  { id: 1, name: "reservation" },
  { id: 1, name: "contect us" },
];
const Navbar = () => {
  return (
    <nav className="mx-auto flex w-full max-w-6xl items-center justify-between p-4">
      <div className="flex items-center space-x-3">
        <ProfileIcon />
        <span className="font-poppins text-sm font-semibold text-black">
          Deli
          <span className="font-poppins text-sm font-semibold text-orange-500">
            zioso
          </span>
        </span>
      </div>
      <div className="hidden flex-row items-center md:flex sm:gap-5 md:gap-8 ">
        {navItems.map((items, idx) => (
          <a
            className="font-poppins text-sm font-normal text-[#311F09] capitalize"
            key={idx}
            href=""
          >
            {items.name}
          </a>
        ))}
      </div>
      <div className="flex flex-row items-center lg:gap-6 md:gap-3">
        <div className="relative flex h-12.5 w-12.5 items-center justify-center rounded-full bg-gray-50">
          <span className="absolute top-1 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
            3
          </span>
          <MdOutlineShoppingCart className="text-2xl text-[#311F09]" />
        </div>
        <CiGrid41 className="text-3xl text-[#311F09] md:hidden" />

        <LoginBtn />
      </div>
    </nav>
  );
};

export default Navbar;
