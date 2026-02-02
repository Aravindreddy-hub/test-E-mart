import React from 'react'
import { computerData } from '../data/computers'
function Computer() {
  const firstfiveComputers = computerData.slice(0, 5);
  return (
    <div>
      <h1>computers</h1>
      <div className="computer-list">
        {firstfiveComputers.map((item) => (
            <div key={item.id} className="computer-item">
                <div className="computer-box">
                    <img className="computer-image" src={item.image} alt={item.model || item.product} />
                
                </div>
            </div>
        ))}
      </div>
    </div>
  )
}

export default Computer
