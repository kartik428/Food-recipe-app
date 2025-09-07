import React from "react";
import './RequiredItems.css'

function Requireditems({ item }) {
  return (
    <div className="item-Container">
      <div className="image-Container">
        <img
          src={`https://spoonacular.com/cdn/ingredients_100x100/${item.image}`}
          alt={item.name}
        />
      </div>

      <div className="item-Name">{item.name}</div>
      <div className="item-Amount">
        {item.amount} {item.unit}
      </div>
    </div>
  );
}

export default Requireditems;
