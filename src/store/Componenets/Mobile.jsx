import React from 'react'
import { mobileData } from '../data/mobiles'
import { Link } from 'react-router-dom';
function Mobile() {
    const firstfiveMobiles = mobileData.slice(0, 5);
    return (
        <div>
            <h1>Mobile Component</h1>
            <div className="mobile-list">
                {firstfiveMobiles.map((item) => (
                    <div key={item.id} className="mobile-item">
                       <Link to={`/mobiles/${item.id}`}>
                        <div className="mobile-box">
                            <img className="mobile-image" src={item.image} alt={item.model || item.product} />
                        </div>
                       </Link>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default Mobile
