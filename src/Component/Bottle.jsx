import React from 'react';

const Bottole = ({bottle,handleAddToCart}) => {
    console.log(bottle)
    const {shipping,ratingsCount,ratings,price,img,name,category,seller,quantity,} = bottle;
   
    return (
        <div>
 <div className="card bg-base-100 shadow-sm">
  <figure>
    <img
      src={img}
      alt={name}/>
  </figure>
  <div className="card-body">
    <h2 className="card-title">
    {name}
      <div className="badge badge-secondary">{seller}</div>
    </h2>
    <p className='text-xl font-bold'> RatingsCount :{ratingsCount}</p>
    <span>price :${price} </span>
    <div className="card-actions justify-between">
      <button className="btn btn-primary">Details</button>
      <button onClick={()=>handleAddToCart(bottle)} className="btn btn-primary">Buy</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Bottole;