import React, { useEffect, useState } from "react";
import "./FoodDetails.css";
import RequiredIngredients from "./RequiredIngredients";
function FoodDetails({ foodId }) {
  const [food, setFood] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const URL = `https://api.spoonacular.com/recipes/${foodId}/information`;
  // const API_KEY ="ce86b49a720c4e579897ffd5b1c13f8d"; //emaildeleted api
  const API_KEY = "2caea2d799d644f28f0cb1538e0ee457"; //kg

  useEffect(() => {
    async function fetchFood() {
      const res = await fetch(`${URL}?apiKey=${API_KEY}`);
      const data = await res.json();
      console.log(data);

      setFood(data);
      setIsLoading(false);
    }
    fetchFood();
  }, [foodId]);

  return (
    <div>
      <div className="recipeCard">
        <h1 className="recipeName"> {food.title}</h1>

        <img className="recipeImage" src={food.image} alt="" />
        <div className="recipeDetails">
          <span>
            <strong>⏰{food.readyInMinutes} Minutes</strong>
          </span>
          <span>
            👪 <strong>Serves {food.servings}</strong>
          </span>
          <span>{food.vegetarian ? " 🥕 Veg" : " 🍗 Non-Veg"}</span>
          <span>{food.vegan ? " 🥕 Vegan" : ""}</span>
        </div>
        <div>
          <span>$ {Math.floor(food.pricePerServing / 10)} Per Serving</span>
        </div>
        <div className="recipeInstructions">
          <ol>
            {isLoading ? (
              <p>Loading...</p>
            ) : (
              <>
                <h2>Ingridients</h2>
                <RequiredIngredients food={food} isLoading={isLoading} />
                <h2>Instructions</h2>
                {food.analyzedInstructions[0].steps.map((step) => (
                  <li key={step.number}>{step.step}</li>
                ))}
              </>
            )}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default FoodDetails;
