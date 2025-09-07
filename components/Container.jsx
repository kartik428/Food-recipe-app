import React from 'react'
import FoodList from './FoodList'
import './Container.css'

function Container({ children }) {
  return (
    <div className='parentContainer'> {children} </div>
  )
}

export default Container
