import React, { useContext } from "react";
import { Context } from "../../context/MainContext";

function Title() {
  const { state } = useContext(Context);

  return (
   <div className="section text-center">
  <h1
    className="text-4xl font-extrabold text-white px-6 py-4 rounded-lg inline-block shadow-lg"
    style={{ backgroundColor: state.color }}
  >
    {state.name}
  </h1>
</div>

    
  );
}

export default Title;
