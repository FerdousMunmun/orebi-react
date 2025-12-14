import React from 'react'
import Container from '/src/components/Container'
import Flex from '/src/components/Flex'
import Image from '/src/components/Image'
import orbiHead from '/src/assets/orbiHead.png'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='py-8'>
        <Container>
            <Flex>
                <div className="w-[50%]">
                    <Link to ={"/"}>
                    <Image src={orbiHead} />
                    </Link>
                </div>
                <div className="w-[50%]">
                    <ul className='flex gap-x-5 font-dmFont text-primaryColor hover:text-[#767676]'>
                        <li><Link to ={"/"}>Home</Link></li>
                        <li><Link to ={"/shop"}>Shop</Link></li>
                        <li><Link to ={"/about"}>About</Link></li>
                        <li><Link to ={"/contact"}>Contact</Link></li>
                    </ul>
                </div>
                
            </Flex>
        </Container>
    </div>
  )
}

export default Header