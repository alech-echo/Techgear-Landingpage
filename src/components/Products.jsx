import Container from './Container'
import ProductCard from './ProductCard'

function Products() {
    
    const products = [
        {
            title:"Gaming",
            image:"src/assets/product-1.png",
            shadow:"src/assets/shadow-1.png"
        },
        {
            title:"Graphic Design",
            image:"src/assets/product-2.png",
            shadow:"src/assets/shadow-2.png"
        },
        {
            title:"Office & Others",
            image:"src/assets/product-3.png",
            shadow:"src/assets/shadow-3.png"
        }
    ]
  return (
    <Container className='grid grid-cols-3 mt-30 mb-5'>
{
    products.map((product,index)=>(
        <div key={index} className='m-5'>
            <ProductCard title={product.title} image={product.image} shadow={product.shadow}/>
        </div>
    ))
}

    </Container>
  )
}

export default Products