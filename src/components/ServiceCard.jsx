
function ServiceCard({image,title, subtitle}) {

  return (
    <div className="relative w-139 h-45 bg-[#FFFFFF]/10 rounded-3xl">

        <div className="absolute left-10 -top-5">
            <img src={image} alt="service image" className='w-45 h-45 object-cover relative z-10' />
        </div>
         <div className="ml-55 w-75">
           <h2 className="text-start text-[22px] pt-6 pb-3">
               {title}
            </h2>

            <p className="text-start text-[14px] opacity-70">
               {subtitle}
            </p>
        </div>
    </div>
  )
}

export default ServiceCard