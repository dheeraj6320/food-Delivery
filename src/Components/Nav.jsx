import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";
import { FiShoppingBag } from "react-icons/fi";
import { dataContext } from '../context/UserContext';
import { food_items } from '../foodData';
import { useSelector } from 'react-redux';

function Nav() {

  let { input, setInput, cate, setCate, showCart, setShowCart } = useContext(dataContext)

  useEffect(() => {

    let newList = food_items.filter((item) =>
      item.food_name.toLowerCase().includes(input.toLowerCase())
    )

    setCate(newList)

  }, [input])

  let items = useSelector(state => state.cart)

  return (
    <div className='max-w-full h-[100px] flex justify-between items-center px-8'>

      <div className='w-[60px] h-[60px] bg-white flex items-center justify-center rounded-md shadow-2xl relative'>
        <MdFastfood className='w-[30px] h-[30px] text-green-500' />
      </div>

      <form
        className='w-[40%] h-[60%] bg-white flex items-center px-5 gap-5 rounded-md shadow-2xl md:w-[70%] hover:border-2 border-green-400 cursor-pointer'
        onSubmit={(e) => e.preventDefault()}
      >

        <IoMdSearch className='text-green-500 w-[20px] h-[20px]' />

        <input
          type="text"
          placeholder="Search for food..."
          className='w-full outline-none text-[20px]'
          onChange={(e) => setInput(e.target.value)}
          value={input}
        />

      </form>

      <div
        className='w-[60px] h-[60px] bg-white flex items-center justify-center rounded-md shadow-2xl relative cursor-pointer'
        onClick={() => setShowCart(true)}
      >

        <span className='absolute text-green-500 top-0 right-2 font-bold'>
          {items.length}
        </span>

        <FiShoppingBag className='w-[30px] h-[30px] text-green-500' />

      </div>

    </div>
  )
}

export default Nav