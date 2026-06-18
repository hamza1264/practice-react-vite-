import React from 'react'
import { useContext } from 'react'
import { SubjectContext } from './contextData'

function SubjectComponent() {
    const subject = useContext(SubjectContext) 
  return (
    <div style={{ backgroundColor: "lightcoral", color: "black", padding: 10 }}>
      <h1>Subject is : {subject}</h1>
    </div>
  )
}

export default SubjectComponent
