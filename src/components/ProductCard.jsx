import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import FavoriteProduct from './FavoriteProduct';

export default function ProductCard() {
    const [product, setProduct] = useState()
    const [fetchErr, setFetchErr] = useState('')
    const { id } = useParams();

    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
        .then(res => {
            console.log(res)
            if(!res.ok) {
                setFetchErr("Status Code: " + res.status)
            }
            return res.json()
        })
        .then(data => setProduct(data))   
    }, [])
console.log(product)
  return (
    product && !fetchErr ?
    <div className='flex flex-col mx-8 px-10 my-10 pb-10 rounded-lg items-center justify-center bg-gray-100 shadow-xl sm:mx-30'>
        <div className='mb-10'>
            <img src={product?.images[0]} className='w-30 sm:w-30 lg:w-70 md:w-50' />
        </div>
        <div>
            <h1 className='font-bold text-2xl mb-4'>{product.title}</h1>
            <p className='text-md mb-4'>{product.description}</p>
            <div className='justify-self-end'>
                <FavoriteProduct id={id} />
            </div>
        </div>
    </div>
    :
    fetchErr ?

    <h1>{fetchErr}</h1>
    :

    <h1>Loading...</h1>
  )
}
