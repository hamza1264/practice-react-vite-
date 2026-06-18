import React from 'react'
import './Button.css'

function Button({onClick,text}) {
  return (
    <div>
      <button className='btn' onClick={onClick}>
        {text}
      </button>
    </div>
  )
}


export default Button
