import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const Products = () => {
    const [data, setData] = useState()
    const [isLoading, setIsLoading] = useState(true)
    useEffect(() => {
        fetch("https://api.escuelajs.co/api/v1/products")
        .then((res) => res.json()) 
        .then((res) => {
            setData(res)
            setIsLoading(false)
        });
    }, [])

     function handleDelete (id){
        fetch(`https://api.escuelajs.co/api/v1/products/${id}`,{
          method: "DELETE",
        });
    }
    

    if(isLoading) return <h1>Iltimos kutib turing...</h1>

  return (
    <div className="grid grid-cols-4 gap-5 p-14 w-full">
      
      
       {data.map((Product) => (
        <div className="bg-amber-50 rounded-xl p-4 shadow-gray-600 shadow-2xl bg-white dark:bg-gray-800 text-black dark:text-white" key={Product.id}>
          <img src={Product.img } alt="" />
            <h2>{Product.title}</h2>
            <p>{Product.desc}</p>
            <p>{Product.price} so'm</p>
            <Link to={"/products/${product.id}"}>
              <button className=" bg-orange-600 py-3 px-6 rounded-xl border-none mr-2">
                Edit
              </button>
            </Link>
            <button onClick={()=> {hendleDelete(product.id)}} className=" bg-orange-600 py-3 px-6 rounded-xl border-none mr-2">Delete</button>
        </div>
       ))}
      
    </div>
  )
}

export default Products