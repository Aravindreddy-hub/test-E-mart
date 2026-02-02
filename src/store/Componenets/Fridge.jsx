import React from 'react'
import { fridgeData } from '../data/fridge';

function Fridge() {
    const firstfiveFridges = fridgeData.slice(0, 5);
  return (
    <div>
      <h2>Refrigerators</h2>
      <div className="fridge-list">
        {firstfiveFridges.map(item => (
          <div key={item.id} className="fridge-box">
            <img src={item.image} alt={item.model} className="fridge-image" />
            
          </div>
        ))}
      </div>
    </div>
  )
}

export default Fridge
