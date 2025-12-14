import React from 'react'
import Product from '/src/components/Product'
import Flex from '/src/components/Flex'
import Container from '/src/components/Container'
import prodOne from '/src/assets/prodOne.png'
import prodTwo from '/src/assets/prodTwo.png'
import prodThree from '/src/assets/prodThree.png'
import prodFour from '/src/assets/prodFour.png'

const NewArrival = () => {
  return (
    <>
<Container>
    <h3 className='font-dmFont text-primaryColor font-bold pb-4'>New Arrivals</h3>
    <Flex className={'gap-x-5'}>
        <div className="w-1/4">
        <Product productImg={prodOne} badgeText={'New'} productTitle={'Basic Crew Neck Tee'} productPrice={'$44.00'}/>
        </div>
          <div className="w-1/4">
        <Product productImg={prodTwo} badgeText={'New'} productTitle={'Basic Crew Neck Tee'} productPrice={'$44.00'}/>
        </div>
          <div className="w-1/4">
        <Product productImg={prodThree}badgeText={'New'} productTitle={'Basic Crew Neck Tee'} productPrice={'$44.00'}/>
        </div>
          <div className="w-1/4">
        <Product productImg={prodFour} badgeText={'New'} productTitle={'Basic Crew Neck Tee'} productPrice={'$44.00'}/>
        </div>
        
    </Flex>
</Container>

    </>
  )
}

export default NewArrival