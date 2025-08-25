import React, { useState } from 'react'
import CheckoutProduct from './CheckoutProduct';
import Subtotal from './Subtotal';
import './Checkout.css';
import { useStateValue } from './StateProviders';
function Checkout() {
  const [{ basket }, dispatch] = useStateValue();
  return (
    <div className='checkout'>
      <div className='checkout__left'>
        <img src='https://cdn.zeebiz.com/sites/default/files/2021/09/28/160502-amazon-discountsbi-twitter.jpg' alt='Not Found' className='checkout__add' />
        <div>
          <h2 className='checkout__title'>
            Your Shopping Basket
          </h2>
          {basket.map(item => (
            <CheckoutProduct
              id={item.id}
              title={item.title}
              image={item.image}
              price={item.price}
              rating={item.rating}
            />
          ))}
        </div>
      </div>

      <div className='checkout__right'>
        <Subtotal />
      </div>
    </div>
  )
}

export default Checkout