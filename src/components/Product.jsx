import React from 'react'
import Badge from '/src/components/Badge'
import Image from '/src/components/Image'
import Flex from '/src/components/Flex'
import { FaHeart } from "react-icons/fa";
import { LuRefreshCcw } from "react-icons/lu";
import { FaShoppingCart } from "react-icons/fa";


const Product = ({productImg,badgeText,productTitle,productPrice}) => {
  return (
   <div className={'relative group'}>
   <Image src={productImg}/>
   <Badge badgeText={badgeText} className={'absolute top-5 left-5'}/>
   <div className="bg-white p-4 hidden group-hover:block absolute bottom-8 left-0 w-full duration-300">
   <Flex className='justify-end gap-x-3'>
     <h3>Add to Wish List</h3><FaHeart />
   </Flex>
    <Flex className='justify-end gap-x-3'>
     <h3>Compare</h3><LuRefreshCcw />
   </Flex>
    <Flex className='justify-end gap-x-3'>
     <h3>Add to Cart</h3><FaShoppingCart />
   </Flex>
   </div>
   <Flex className=" justify-between mt-2">
    <h3>{productTitle}</h3>
    <h3>{productPrice}</h3>
   </Flex>
   </div>
  )
};

export default Product