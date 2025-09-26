import React, { useContext } from "react";
import { Context } from "../../context/MainContext";

const colors = [
  {
    id: 1,
    color: "red",
  },
  {
    id: 2,
    color: "blue",
  },
  {
    id: 3,
    color: "orange",
  },
  {
    id: 4,
    color: "black",
  },
  {
    id: 5,
    color: "purple",
  }
];

const firstnames = [
     {
    id: 1,
    name:"Shohrux",
  },
  {
    id: 2,
    name:"Aziz",
  },
  {
    id: 3,
    name:"Ilya",
  },
    {
    id: 4,
    name:"Shohjahon",
  },
    {
    id: 5,
    name:"Islom",
  }
]

function Header() {
const {dispatch} = useContext(Context);

const changeName = (name) => {
    dispatch({type: "CHANGE_NAME", payload: name})    
};

const changeColor = (color) => {
    dispatch({type: "CHANGE_COLOR", payload: color})
}

  return <header className="bg-white shadow">
  <div className="container flex justify-between items-center py-4">
    <a href="#" className="text-2xl font-bold">Logo</a>

    <ul className="flex gap-2">
      {firstnames.map((firstname) => (
        <li key={firstname.id}>
          <button
            onClick={() => changeName(firstname.name)}
            className="btn btn-primary"
          >
            {firstname.name}
          </button>
        </li>
      ))}
    </ul>

    <ul className="flex gap-2">
      {colors.map((c) => (
        <li key={c.id}>
          <button
            onClick={() => changeColor(c.color)}
            className="btn btn-dark"
          >
            {c.color}
          </button>
        </li>
      ))}
    </ul>
  </div>
</header>

    
  
}

export default Header;
