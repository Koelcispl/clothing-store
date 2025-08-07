import React from 'react'
import "./Benefit.css"
import { FiBox } from "react-icons/fi";
import { TbTruckDelivery } from "react-icons/tb";
import { FiCreditCard } from "react-icons/fi";
import { FaHeadphones } from "react-icons/fa6";


const benefitData = [
  {
    id: 1,
    icon: <FiBox />, 
    head: "Free shipping",
    para:
      "Free shipping on orders $65.",
  },
  {
    id: 2,
    icon: <TbTruckDelivery />,
    head: "Free returns",
    para:
      "30-days free return policy.",
  },
  {
    id: 3,
    icon: <FiCreditCard />,
    head: "Secured payments",
    para:
      "We accept all major credit cards",
  },
    {
    id: 4,
    icon: <FaHeadphones />,
    head: "Customer service",
    para:
      "Top notch customer service",
  },
];

const Benefit = () => {
  return (
    <div className='benefit'>
      <div className='benefit-box'>
          {
            benefitData.map((ben) => {
              return (
                <div key={ben.id} className="ben-card">
                <div className='ben-icon'>
                {ben.icon}
                </div>
                <div className="ben-text">
                <h3>{ben.head}</h3> 
                <p>{ben.para}</p>
                </div>
                </div>
              );
            })
          }
      </div>
    </div>
  )
}

export default Benefit