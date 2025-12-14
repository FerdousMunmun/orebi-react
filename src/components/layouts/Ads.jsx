import Container from '/src/components/Container'
import Flex from '/src/components/Flex'
import adsOne from '/src/assets/adsOne.jpg'
import Image from '/src/components/Image'
import adsTwo from '/src/assets/adsTwo.png'
import adsThree from '/src/assets/adsThree.jpg'
import { Link } from 'react-router-dom'

const Ads = () => {
  return (
    <div className='py-5'>
        <Container>
            <Flex className={'gap-x-10'}>
<div className="w-1/2">
   <Link to={'/'}>
   <Image src={adsOne} className/>
   </Link> 
</div>
<div className="w-1/2">
   <Link to={'/'}>
   <Image src={adsTwo}/>
   </Link>
    <Link to={'/'}>
    <Image src={adsThree} className={'mt-10'}/>
    </Link>

</div>

            </Flex>

        </Container>
    </div>
  )
}

export default Ads