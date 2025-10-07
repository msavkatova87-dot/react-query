import React, { use, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Update = () => {
    const [img, setImg] = useState("")
    const [title, setTitle] = useState("")
    const [desc, setDesc] = useState("")
    const [price, setPrice] = useState("")
    const [product, setProduct] = useState({}) 

    let {id} = useParams()
    console.log(id);

    let nav = useNavigate()

    useEffect(() => {
        fetch(`https://api.escuelajs.co/api/v1/products/${id}`).then((res) => res.json())
        .then((res) => {
            console.log(res);
            setProduct(res)
        });
    }, {id})

    function handleUpdate(e){
        e.preventDefault()
        fetch(`https://api.escuelajs.co/api/v1/products/${id}`,{
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({title, price, img, desc})
        });
        alert("Product updated!")
        nav("/products")
    }
    
  return (
    <div className=''>
        <form onSubmit={handleUpdate} className="flex rounded-xl flex-col ml-70 gap-2 max-auto w-2/6 p-14 my-48  bg-blue-50">
            <input defaultValue={product.img} onChange={(e) => setImg(e.target.value)} className="p-2.5 border-2 border-orange text-black rounded-xl" type="text" placeholder="Image url" />
            <input defaultValue={product.title} onChange={(e) => setTitle(e.target.value)} className="p-2.5 border-2 border-orange text-black rounded-xl" type="text" placeholder="title" />
            <input defaultValue={product.desc} onChange={(e) => setDesc(e.target.value)}  className="p-2.5 border-2 border-orange text-black rounded-xl" type="text" placeholder="desc" />
            <input defaultValue={product.price} onChange={(e) => setPrice(e.target.value)} className="p-2.5 border-2 border-orange text-black rounded-xl" type="text" placeholder="price" />
            <button className="py-2.5 px-5 bg-orange-600 rounded-xl  " type="submit">Update</button>
        </form>
    </div>
  )
}

export default Update