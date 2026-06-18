import React from 'react'
import Button from '../Button'
import './Counter.css'

import { useState } from 'react'

function Counter() {

    const [count, setCount] = useState(0)

    return (
        <div>

            <div className='container'>
                <h1 className='heading'>
                    counter: {count}
                </h1>
                <Button text="increment" onClick={() => setCount(count + 1)} />
                <Button text="decrement" onClick={() => setCount(count - 1)} />
          
            </div>

        </div>
        
    )
}

export default Counter
