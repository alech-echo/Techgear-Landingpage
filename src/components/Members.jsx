import Container from './Container'
import MemberCard from './MemberCard'

function Members() {

    const members = [
        {
            title: "Electros Softwares",
            image: "src/assets/member-1.png",
        },
        {
             title: "Electros Softwares",
            image: "src/assets/member-2.png",
        },
        {
            title: "Electros Softwares",
            image: "src/assets/member-3.png",
        },
        {
            title: "Electros Softwares",
            image: "src/assets/member-4.png",
        }
    ]
    return (
        <Container className='grid grid-cols-4 mt-10 mb-5'>
            {
                members.map((member, index) => (
                    <div key={index} className=' m-4'>
                        <MemberCard title={member.title} image={member.image} />
                    </div>
                ))
            }

        </Container>
    )
}

export default Members