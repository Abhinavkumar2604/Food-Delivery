import React from 'react'
import './ExploreMenu.css'
import {menu_list} from '../../assets/assets.js'
const ExploreMenu = ({category, setCategory}) => {
  return (
    <div className="explore-menu" id='explore-menu'>
        <h1>Explore Our Menu</h1>
        <p className="explore-menu-text">Choose from a diverse menu featuring a delecious array of dishes. Our mission is to satisfy your craving and elevate your dining experience.</p>
        <div className="explore-menu-list" >
            {menu_list.map((item,index)=>{
                return(
                    <div className="explore-menu-list-item" key={index} onClick={()=> setCategory(prev=>prev === item.menu_name?"All": item.menu_name)}>
                        <img src={item.menu_image} alt={item.name} className={category === item.menu_name? "active":""}/>
                        <p>{item.menu_name}</p>
                    </div>
                )
            })}
        </div>
        <hr/>
    </div>
  )
}

export default ExploreMenu