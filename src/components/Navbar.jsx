import React from "react";

const Navbar = () => {
  return (
    <header className="py-2 bg-gray-950 border-grey-100">
      <nav className="flex justify-around">
        <img src="./src/assets/react.svg" />
        <ul className="flex gap-20 text-white">
          <li>Profile</li>
          <li>About</li>
          <li>Project</li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
