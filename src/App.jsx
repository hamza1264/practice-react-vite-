import { useState } from 'react'
// import Button from './components/Button'
// import Counter from './components/counter/Counter'
import Collage from './components/context API/Collage'
// import ClassComponent from './components/context API/ClassComponent'
import { SubjectContext } from './components/context API/contextData'





function App() {
const [subject, setSubject] = useState("")
  return (
    <>
      {/* <div>
        <h1>Hamza Ansari</h1>
        <Button text="login"  />
        <Button text="signup" />
        <Button text="products" />
        <Button text="profile" />
        <Button text="settings" />
        <Counter />
      </div> */}
      <h1 style={{textAlign: 'center'}}>Context API</h1>
      <div style={{ backgroundColor: "yellow", color: "black", padding: 10 }}>
        <SubjectContext.Provider value={subject}>
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">Select Subject</option>
            <option value="English">English</option>
            <option value="Maths">Maths</option>
            <option value="Computer">Computer</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
          </select>
          <button style={{ marginLeft: 10 }} onClick={() => setSubject("")}>
            Reset
          </button>
          <h1>Context API</h1>
          <Collage />

        </SubjectContext.Provider>


      </div>



    </>
  )
}

export default App
