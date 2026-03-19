import React, { useContext, useState } from 'react'
import Nav from '../Components/Nav'
import categories from '../Category'
import Card from '../Components/Card'
import { food_items } from '../foodData'
import { dataContext } from '../context/UserContext'
import { RxCross2 } from "react-icons/rx";
import { useSelector } from "react-redux";
import Card2 from '../Components/Card2'
import { toast } from 'react-toastify'




function Home() {
  let {cate,setCate,input,showCart,setShowCart}=useContext(dataContext)
 

  function filter(category){
    if(category=='All'){
      setCate(food_items)
    }else{
      let newList=food_items.filter((item)=>(item.food_category===category))
      setCate(newList)
    }
  }
  let items=useSelector(state=>state.cart)

  let subtotal=items.reduce((total,item)=>total+item.qty*item.price,0)
  let deliveryFree=20;
  let taxes=subtotal*0.5/100;
  let total =Math.floor( subtotal+deliveryFree+taxes)
  return (
    <div className='w-full bg-slate-300 min-h-screen'>
      <Nav/>
      {!input?<div className='flex flex-wrap justify-center items-center gap-6 w-full '>
        {categories.map((item)=>(
          <div 
            key={item.id} 
            className='w-[140px] h-[150px] bg-white flex flex-col items-center gap-5 p-5 justify-cenetr text-[20px] font-bold text-gray-700 rounded-lg shadow-2xl hover:bg-green-200 cursor-pointer transition-all duration-200 
            hover:border-2 border-green-300 cursor-pointer'
            onClick={()=>filter(item.name)}>
          
            {item.image}
            {item.name}
          </div>
        ))}
      </div>:null}

      
      <div className='w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8'>
        {cate.length>1?cate.map((item)=>(
            <Card name={item.food_name} image={item.food_image}
            price={item.price} id={item.id} type={item.food_type}/>
        ))
        :<div className="w-full h-[60vh] flex items-center justify-center">
  <div className="flex flex-col items-center gap-4 p-8 
  bg-white/80 backdrop-blur-md rounded-2xl shadow-xl
  transition-all duration-500 ease-in-out
  hover:scale-105 hover:shadow-2xl">

    <span className="text-6xl transition-transform duration-500 hover:rotate-12">
      🍽️
    </span>

    <h1 className="text-3xl font-bold bg-gradient-to-r 
    from-red-400 via-orange-400 to-yellow-400 
    bg-clip-text text-transparent">
      No Dish Found
    </h1>

    <p className="text-gray-400 text-sm">
      Try searching for something delicious 😋
    </p>

  </div>
</div>}
        

      </div>
      <div  className={`w-full md:w-[40vw] h-full fixed top-0 right-0
       bg-white shadow-xl p-6 transition-all duration-500 flex flex-col  items-center
       overflow-auto ${showCart?"translate-x-0":"translate-full"}`}>
        <header className='w-full flex justify-between items-center'>
          <span className='text-green-500 font-semibold text[18px]'>Order items</span>
          <RxCross2 className='w-[30px] h-[30px] text-green-500 font-semibold text[18px] cursor-pointer
          hover:text-gray-600' onClick={()=>setShowCart(false)}/>

        </header>
        {items.length>0?<>
        <div className='w-full mt-9 flex flex-col gap-6'>
          {
          items.map((items)=>(
            <Card2 nmae={items.name} price={items.price} image={items.image} id={items.id} qty={items.qty}/>
          ))}
        </div>
       <div className='w-full border-t-2 border-b-2 border-gray-700 mt-6
       flex flex-col gap-2 p-8  '>

        <div className='w-full flex justify-between items-center'> 
          <span className='text-lg text-gray-600 font-semibold'>Subtotal</span>
          <span className='text-gray-700 font-semibold text-xl'>Rs{subtotal}/</span>
        </div>

        <div className='w-full flex justify-between items-center'> 
          <span className='text-lg text-gray-600 font-semibold'>DeliveryFree</span>
          <span className='text-gray-700 font-semibold text-xl'>Rs{deliveryFree}/</span>
        </div>
        <div className='w-full flex justify-between items-center'> 
          <span className='text-lg text-gray-600 font-semibold'>Taxes</span>
          <span className='text-gray-700 font-semibold text-xl'>Rs{taxes}/</span>
        </div>

       </div>
        <div className='w-full flex justify-between items-center p-6'> 
          <span className='text-2xl text-gray-600 font-semibold'>Total</span>
          <span className='text-gray-700 font-semibold text-2xl'>Rs{total}/</span>
        </div>
        <button className='w-full p-3 rounded-lg bg-green-500
        text-white hover:bg-green-400 transition-all'
        onClick={()=>{
          toast.success("Oredr Placed..")

        }}>Place Order</button>
        </>
        :<div className="w-full h-[60vh] flex items-center justify-center">
  <div className="flex flex-col items-center gap-4 p-8 
  bg-white/80 backdrop-blur-md rounded-2xl shadow-xl
  transition-all duration-500 ease-in-out
  hover:scale-105 hover:shadow-2xl">

    <span className="text-6xl transition-transform duration-500 hover:rotate-12">
      🛒
    </span>
    <h1 className="text-3xl font-bold text-green-500 
    transition-all duration-500 hover:text-green-600">
      Empty Cart
    </h1>
    <p className="text-gray-400 text-sm">
      Add some delicious food to your cart 😋
    </p>
  </div>
</div>}
        

      </div>
    </div>
  )
}

export default Home