import React ,{useState}from 'react'
import food from './aspects/images.jpeg'
import food1 from './aspects/foodimg.jpeg'

import './css/Home.css'

const Home = () => {
  const [pic,setPic]=useState(food);
  function changePic(){
      setPic(food1)
    }
    function back(){
      setPic(food)
    }
  return (
    <div className='design'>
      <h1 className='sabi'>FOOD ITEM🥗</h1>
      <div>
        <img src={pic}  alt='' onMouseEnter={changePic} onMouseLeave={back}/>
      </div>
      <p>Delicious recipes, fresh flavors, and happiness on every plate!</p>
        <button className='button'> Menu 🍽️</button>
      </div>
  )
}

export default Home