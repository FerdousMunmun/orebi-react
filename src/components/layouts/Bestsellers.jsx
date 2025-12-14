import Product from '/src/components/Product'
import Flex from '/src/components/Flex'
import Container from '/src/components/Container'
import prodFive from '/src/assets/prodFive.png'
import prodSix from '/src/assets/prodSix.png'
import prodSev from '/src/assets/prodSev.png'
import prodEig from '/src/assets/prodEig.png'

const Bestsellers = () => {
  return (
      <>
    <Container>
        <h3 className='font-dmFont text-primaryColor font-bold pb-4'>New Arrivals</h3>
        <Flex className={'gap-x-5'}>
            <div className="w-1/4">
            <Product productImg={prodFive} badgeText={'New'} productTitle={'Basic Crew Neck Tee'} productPrice={'$44.00'}/>
            </div>
              <div className="w-1/4">
            <Product productImg={prodSix} badgeText={'New'} productTitle={'Basic Crew Neck Tee'} productPrice={'$44.00'}/>
            </div>
              <div className="w-1/4">
            <Product productImg={prodSev}badgeText={'New'} productTitle={'Basic Crew Neck Tee'} productPrice={'$44.00'}/>
            </div>
              <div className="w-1/4">
            <Product productImg={prodEig} badgeText={'New'} productTitle={'Basic Crew Neck Tee'} productPrice={'$44.00'}/>
            </div>
            
        </Flex>
    </Container>
    
        </>
  )
}

export default Bestsellers