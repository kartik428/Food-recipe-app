import React from "react";
import FoodItem from "./FoodItem";
import './FoodList.css'
function FoodList({foodData = [], setFoodId}) {
  return (
    <div className="container" >
      {/* {foodData.map((food) => (
      <FoodItem setFoodId={setFoodId} key={food.id} food={food}/>
     ))} */}
      {foodData.length > 0 ? (
        foodData.map((food) => (
          <FoodItem setFoodId={setFoodId} key={food.id} food={food} />
        ))
      ) : (
        <p>No food found.</p>
      )}
    </div>
  );
}

export default FoodList;
