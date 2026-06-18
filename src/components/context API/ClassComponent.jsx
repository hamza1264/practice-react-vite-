import React from 'react'
import StudentComponent from './StudentComponent'

function ClassComponent() {
    return (
        <div style={{ backgroundColor: "skyblue", color: "black", padding: 10 }}>
            <h1>Class Component</h1>
            <StudentComponent />
        </div>
    )
}

export default ClassComponent
