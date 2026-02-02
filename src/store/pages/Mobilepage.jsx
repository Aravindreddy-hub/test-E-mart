import React from 'react'
import { mobileData } from '../data/mobiles'
import Navbar from '../Componenets/Navbar'

function Mobilepage() {
  return (
    <div>
      <Navbar />
      <h1>Mobiles</h1>
      <p>Explore our range of mobile phones.</p>
      <div className="mobile-container">

          {mobileData.map((mobile) => (
            <div className="mobile-box" key={mobile.id}>
              <div className="mobile-image-container">
                <img src={mobile.image} alt={mobile.name} className="mobile-image" />
              </div>
              <div className="mobile-details">
                <h2 className="mobile-name">{mobile.name}</h2>
                <p className="mobile-description">{mobile.description}</p>
                <div className="mobile-price">${mobile.price}</div>
              </div>
            </div>
          ))}
        
      </div>
    </div>
  )
}

export default Mobilepage
