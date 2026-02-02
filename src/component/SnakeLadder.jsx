import React from 'react'

const SnakeLadder = () => {

    let count = 0;
  
  return (
    <div>
        <div className='main-container'>
           {Array.from({length: 10}).map((_, index, arr) =>{
            return (
                <div key={index} style={{display: 'flex', alignItems: 'start'}} className={`${index % 2 && 'box-container'}`}>
                    {arr.map(() =>{
                        count++;
                        return (
                            <div className={`${count % 2 === 0 ? 'box1': 'box2'}`} key={index}>{count}</div>
                        )
                    })}
                </div>
            )
           })}
        </div>
    </div>
  )
}

export default SnakeLadder