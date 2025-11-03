import Container from './Container'
import ServiceCard from './ServiceCard'

function Services() {

    const services = [
        {
            title: "GamingLifetime Guarantee",
            subtitle: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
            image: "src/assets/1.png",
        },
        {
            title: "Good Price",
            subtitle: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
            image: "src/assets/2.png",
        },
        {
            title: "Free Software Updates",
            subtitle: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
            image: "src/assets/3.png",
        },
        {
            title: "24/7 Support",
            subtitle: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
            image: "src/assets/4.png"
        }
    ]
    return (
        <Container className='grid grid-cols-2 mt-10 mb-5'>
            {
                services.map((service, index) => (
                    <div key={index} className=' m-4'>
                        <ServiceCard title={service.title} subtitle={service.subtitle} image={service.image} />
                    </div>
                ))
            }

        </Container>
    )
}

export default Services