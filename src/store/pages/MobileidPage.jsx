import React from 'react'
import { useParams } from 'react-router-dom'
import { mobileData } from '../data/mobiles'
function MobileidPage() {
  const { id } = useParams()
  const mobile = mobileData.find((m) => m.id === id)
   console.log(id);
  if (!mobile) {
    return <div>Mobile not found</div>
  }

  return (
    <div>
      <h1>{mobile.name}</h1>
      <div className="mobile-details">
        <img src={mobile.image} alt={mobile.name} className="mobile-image" />
        <p className="mobile-description">{mobile.description}</p>
        <div className="mobile-price">${mobile.price}</div>
        <button className="add-to-cart-button">Add to Cart</button>
      </div>
    </div>
  )
}

export default MobileidPage

