import React from 'react'
import './InnerContainer.css'
function InnerContainer({children}) {
  return (
    <div className='innerContainer'>
      {children}
    </div>
  )
}

export default InnerContainer
