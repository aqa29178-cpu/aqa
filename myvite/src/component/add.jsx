// import React from 'react'

// const add = ({name, classname, qualification}) => {
//   return (
//     <div>add
//         <h1>Name:- {name}</h1>
//         <h1>Classname:-{classname}</h1>
// <h1>Qualification:-{  qualification}</h1>
//     </div>
//   )
// }

// export default add

import React from 'react'


function Product({ name, price, image, onAdd }) {
  return (
    <div className="product-card">

      <img src={image} alt={name} />

      <h3>{name}</h3>

      <h2>₹{price.toLocaleString("en-IN")}</h2>

      <button onClick={onAdd}>
        Add to Cart
      </button>

    </div>
  )
}

export default Product

