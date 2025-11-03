import { Info, ShoppingCart } from "lucide-react"
import Button from "./Button"
import Container from './Container'

function Hero() {
  return (
    <Container className={"flex items-center justify-between"}>
      <div className='flex flex-col w-121 text-start' id="home">
        <h2 className='text-5xl font-bold whitespace-nowrap'>G502 HERO WIRELESS</h2>
        <h3 className='text-2xl opacity-20 mt-4'>Logitech's High Performance Wireless Gaming Mouse</h3>
        <p className='mt-4'>
          The Razer Ouroboros is outfitted with the most advanced & configurable sensor yet, the all-new 8200dpi 4G laser sensor. It tracks so precisely, you always hit targets exactly where you need to.
        </p>
        <p className='text-primary text-2xl mt-5'>
          USD 99.99
        </p>
        <div className="flex space-x-3 mt-4">
          <Button>
            <ShoppingCart className="mr-2" />
            ADD TO
          </Button>
          <Button>
            <Info className="mr-2" />
            MORE
          </Button>
        </div>
      </div>
      <div className="relative w-150 h-160">
        <img src="src\assets\hero_img.png" alt="G502 HERO Wireless Mouse" className='w-150 h-160 object-cover relative z-10' />
        <h2 className="absolute bottom-50 -right-20 text-[150px] text-primary font-bold rotate-90 z-0">G502</h2>
      </div>
    </Container>
  )
}

export default Hero