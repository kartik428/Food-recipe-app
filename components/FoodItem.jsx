import React from 'react'
import './FoodItem.css'
function FoodItem({ food, setFoodId }) {
  return (
    <div className='itemContainer cardGrid' >
        <img src={food.image} alt="" />
        <h1>{food.title}</h1>
        <button onClick={()=>{setFoodId(food.id) }} >View Recipe</button>
    </div>
  )
}

export default FoodItem
