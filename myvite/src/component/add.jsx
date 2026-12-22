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

const Product = ({ name, price, image }) => {
  return (
    <div className="product">
      <img src={image} alt={name} />

      <h2>{name}</h2>

      <h3>₹{price}</h3>

      <button>Add to Cart</button>
    </div>
  )
}

export default Product