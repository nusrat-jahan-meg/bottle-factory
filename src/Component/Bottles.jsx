import React, { use,  } from 'react'
import Bottole from './Bottle'

function Bottles({ bottlePromises,handleAddToCart}) {
    const bottles = use(bottlePromises)
  

    return (
        <div>
            <h1>Bottles : {bottles.length} </h1>
          <div className='grid grid-cols-3 gap-4 p-5'>
              {
                bottles.map (bottle => <Bottole key={bottle.id} bottle = {bottle} handleAddToCart ={handleAddToCart} ></Bottole> )
            }
          </div>
        </div>
    )
}

export default Bottles
