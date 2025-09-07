import React from "react";
import Requireditems from "./Requireditems";

function RequiredIngredients({ food, isLoading }) {
  return (
    <div>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        food.extendedIngredients.map((item, index) => (
      <Requireditems item={item} index={index} />
        ))
      )}
    </div>
  );
}

export default RequiredIngredients;
