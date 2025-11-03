import { ArrowRight } from 'lucide-react'
import Container from './Container'

function Title({title, subTitle}) {
    return (
        <Container>
            <div className="relative" id={title.toLowerCase()}>
                <h1 className="text-[80px] opacity-15 text-primary text-center mt-10 font-light uppercase">{title}</h1>
                <p className="absolute bottom-1 right-0 left-0 font-semibold text-[28px] text-center">
                     {subTitle}
                </p>
            </div>
            <div className='flex justify-center items-center text-primary'>
                <p className='mt-0'>
                    view more
                </p>
                <ArrowRight className='ml-2' />
            </div>
        </Container>
    )
}

export default Title