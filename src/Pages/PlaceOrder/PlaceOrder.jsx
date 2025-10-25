import React, { useContext } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../Context/storeContext'
const PlaceOrder = () => {

  const {getTotalCartAmount} = useContext(StoreContext)
  return (
    <form className="place-order">
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multiple-fields">
          <input type=" text"  placeholder='First Name'/>
          <input type="text"  placeholder='Last Name'/>

        </div>
        <input type="email" placeholder='Email address' />
        <input type="text" placeholder='Street'/>
        <div className="multiple-fields">
          <input type=" text"  placeholder='City'/>
          <input type="text"  placeholder='State'/>

        </div>
        <div className="multiple-fields">
          <input type=" text"  placeholder='Zip Code'/>
          <input type="text"  placeholder='Country'/>

        </div>
        <input type="text" placeholder='Phone Number' />

      </div>
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Total Amount:</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>   ${getTotalCartAmount()}</p>
              <hr />
            </div>
            <div className="cart-total-details">
              <p>Delivery Fees</p>
              <p>{getTotalCartAmount()===0?0:2} </p>
              <hr />
            </div>
            <div className="cart-total-details">
              <b>Total</b>
              <b>${getTotalCartAmount()===0 ? 0: getTotalCartAmount()+2}</b>
              <hr />
            </div>
            <button>Proceed to Payment</button>
          </div>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder