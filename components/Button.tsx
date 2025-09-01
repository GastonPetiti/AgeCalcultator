import React from "react";

function Button() {
  return (
    <button
      type="submit"
      className=" size-12
      bg-electric-violet-500 rounded-full
      hover:bg-electric-violet-300
      cursor-pointer
      z-20
      fixed
    "
    >
      <img
        className="h-full w-full p-1.5"
        src="/assets/images/icon-arrow.svg"
        alt="arrow"
      />
    </button>
  );
}

export default Button;
