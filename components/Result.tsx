import React from "react";

function Result() {

  return (
    <div
      className="
    font-poppins
    italic
    font-extrabold
    text-3xl
    flex
    flex-col
    items-start
    gap-4"
    >
      <h3 className="flex gap-3">
        <span className="text-electric-violet-500">- - </span>
        years
      </h3>
      <h3 className="flex gap-3">
        <span className="text-electric-violet-500">- - </span>
        months
      </h3>
      <h3
        className="
      flex
      gap-3
      "
      >
        <span className="text-electric-violet-500">- - </span>
        days
      </h3>
    </div>
  );
}

export default Result;
