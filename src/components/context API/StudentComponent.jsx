import React from 'react'
import SubjectComponent from './SubjectComponent'

function StudentComponent() {
    return (
        <div style={{ backgroundColor: "lightgreen", color: "black", padding: 10 }}>
            <h1>Student Component</h1>
            <SubjectComponent />
        </div>
    )
}

export default StudentComponent
