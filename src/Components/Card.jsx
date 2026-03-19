import React from 'react'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from "react-redux";
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';

function Card({name, image, id, price, type}) {

  let dispatch = useDispatch()

  return (
    <div className='w-[300px] h-[400px] bg-white p-3 hover:border-2 border-green-300 cursor-pointer'>
      
      <div className='w-full h-[60%] overflow-hidden rounded-lg flex flex-col gap-3 shadow-2xl'>
        <img src={image} alt={name} className='object-cover w-full h-full'/>
      </div>

      <div className='text-2xl font-bold'>
        {name}
      </div>

      <div className='w-full flex justify-between items-center'>
        <div className='text-lg font-bold text-green-500'>
          RS {price}
        </div>

        <div className='flex gap-2 text-green-500'>
          {type === 'veg' ? <LuLeafyGreen/> : <GiChickenOven/>}
          <span className='font-bold'>{type}</span>
        </div>
      </div>

      <button
        className='w-full p-3 bg-green-600 rounded-lg text-white hover:bg-green-400 transition-all'
        onClick={() => {dispatch(AddItem({ id:id, name:name, price:price, image:image ,qty:1 }));
      toast.success("Item Added")}
      }>Add to dish
      </button>

    </div>
  )
}

export default Card;