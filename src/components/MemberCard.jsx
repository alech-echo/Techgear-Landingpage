
function MemberCard({ image, title }) {

  return (
    <div className=" w-68 h-60 bg-[#FFFFFF]/10 rounded-3xl">

      <div className="flex flex-col justify-center items-center">
        <img src={image} alt="member image" className='w-56 h-40 object-cover relative z-10' />
        <h2 className="text-start text-[22px] pt-6 pb-3">
          {title}
        </h2>
      </div>
    </div>
  )
}

export default MemberCard