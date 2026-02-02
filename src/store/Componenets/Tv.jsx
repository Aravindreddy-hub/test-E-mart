import React from 'react'
import { tvData} from '../data/tv';
function Tv() {
    const firstfivetvs = tvData.slice(0, 5);
  return (
    <div>
      <h2 className='tv-title'>Televisions</h2>
      <div className="tv-list">
        {firstfivetvs.map(item => (
          <div key={item.id} className="tv-box">
            <img src={item.image} alt={item.model} className="tv-image" />
            
          </div>
        ))}
      </div>
    </div>
  )
}

export default Tv
