
import { Facebook, Github, Instagram, Mail, PhoneCall, Twitter } from 'lucide-react'
import Container from './Container'
import Button from './Button'

function Contacts() {
    return (
        <Container className={'flex mt-10'}>
            <div className='w-1/3 p-5 text-sm'>
                <h2 className="font-bold text-3xl text-primary">TechGear</h2>
                <h3 className="font-bold mt-4">Direct Channels</h3>

                <div className='flex mt-4'>
                    <PhoneCall className='size-5 text-primary' />
                    <p className='mx-2'> +509 1234 5678 </p>
                </div>
                <div className='flex mt-4'>
                    <Mail className='size-5 text-primary' />
                    <p className='mx-2'>support@techgear.io</p>
                </div>
                <h3 className="font-bold mt-4">Social Media</h3>
                <div className='flex space-x-4 text-primary mt-4'>

                    <Facebook />
                    <Instagram />
                    <Twitter />
                    <Github />

                </div>
            </div>

            <div className='w-2/3 p-5'>

                <h3 className="font-bold">Feel free to send us your message</h3>

                <form>
                    <div className='flex gap-4 w-full'>
                        <div className='w-1/2'>
                            <input type='text' placeholder='Your name*' className='bg-[#FFFFFF]/20 w-full rounded-sm p-2 m-2' />
                        </div>
                        <div className='w-1/2'>
                            <input type='text' placeholder='Your email*' className='bg-[#FFFFFF]/20 w-full rounded-sm p-2 m-2' />
                        </div>
                    </div>

                    <div className='w-full'>
                        <input type='text' placeholder='Subject' className='bg-[#FFFFFF]/20 w-full rounded-sm p-2 m-2' />

                        <textarea type='text' placeholder='Message*' className=' w-full h-50 bg-[#FFFFFF]/20  rounded-sm p-2 m-2' />
                    </div>

                    <div className='flex items-center justify-center'>
                        <Button className={'w-1/2'}>
                            SUBMIT
                        </Button>
                    </div>


                </form>

            </div>

        </Container>
    )
}

export default Contacts