import Container from "./Container"


function Footer() {

    const footer = [
        {
            title: "Products",
            subtitle: [
                "Gaming",
                "Graphic Design",
                "Office",
                "Family",
                "Personalized"
            ]
        },
        {
            title: "showrooms",
            subtitle: [
                "Showroom Washington, D.C.",
                "Showroom New York City",
                "Showroom San Francisco",
                "Showroom Hoston"
            ]
        },
        {
            title: "family members",
            subtitle: [
                "Electros Softwares",
                "Tera Tech Labư",
                "TC Predator Gaming",
                "SpacePlay",
                "V-Poweration",
                "AX3 AI System"
            ]
        },
        {
            title: "help center",
            subtitle: [
                "FAQs",
                "Terms of Use",
                "Privacy Policy"
            ]
        }
    ]


    return (
        <div className='bg-[#111111] mt-10'>
            <Container className='flex justify-between gap-6 pt-10'>
                {
                    footer.map(
                        (item, index) => (
                            <div key={index} className='flex flex-col'>
                                <h2 className="uppercase font-bold mb-4 opacity-50">
                                    {item.title}
                                </h2>
                                {
                                    item.subtitle.map(
                                        (subtitle, index) => (
                                            <p key={index} className="opacity-50 p-1">
                                                {subtitle}
                                            </p>
                                        )
                                    )
                                }

                            </div>
                        )
                    )
                }
            </Container>
            <div className="max-w-[80rem] mx-auto flex justify-center border-t border-[#FFFFFF]/50 mt-6 ">
                <p className="p-4 opacity-50">
                    Copyright © 2020 TechGear Inc. All rights reserved
                </p>

            </div>
        </div>




    )
}

export default Footer