
function ProductCard({image, shadow, title}) {

  return (
    <div className="relative w-90 h-65 bg-[#FFFFFF]/10 rounded-3xl">

        <div className="absolute right-10 -top-16">
            <img src={image} alt="product image" className='w-75 h-60 object-cover relative z-10' />
        </div>
         <div className="absolute right-10 bottom-6">
            <img src={shadow} alt="product shadow" className='object-cover relative z-10' />
        </div>

        <div>
            <h2 className="absolute bottom-3 left-0 right-0 text-center font-bold text-[20px]">
                {title}
            </h2>
        </div>

    </div>
  )
}

export default ProductCard