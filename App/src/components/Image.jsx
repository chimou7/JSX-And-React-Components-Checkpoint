import React from 'react'
import product from '../data/product'
const Image = () => {
  return (
    <div>
       <img 
      src={product.image} 
      alt={product.name}
      style={{ width: '100%', height: '300px', objectFit: 'cover' }}
    />
    </div>
  )
}

export default Image