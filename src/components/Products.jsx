import React, { useState, useEffect, use } from 'react'
import { Link } from 'react-router-dom';

export default function Products() {
    const [products, setProducts] = useState();
    const [categories, setCategories] = useState();
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('');
    const [err, setErr] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('')

    useEffect(() => {
        fetch(search ? "https://dummyjson.com/products/search?q=" + search : !selectedCategory ? "https://dummyjson.com/products" : `https://dummyjson.com/products/category/${selectedCategory}`)
        .then(res => {
            if(!res.ok) {
                setErr("ERROR | Status Code: " + res.status)
                return;
            }
            else{
                setLoading(false)
            }
            return res.json()
        })
        .then(data => setProducts(data.products))
    }, [selectedCategory, search]);

    useEffect(() => {
        fetch("https://dummyjson.com/products/categories")
        .then(res => res.json())
        .then(data => setCategories(data))
    }, []);

    function handleChange(e) {
        setSearch(e.target.value);
    }
    
    const productsElement = products?.map((product) => {
        return (
            <Link to={'products/' + product.id} className='flex flex-col h-90 bg-gray-50 hover:bg-gray-200 transition cursor-pointer shadow-xl rounded-xl' key={product.id}>
                <div className='min-w-42 flex justify-center'>
                    <img src={product.images[0]} className='w-42'/>
                </div>
                <div className='flex flex-col justify-between py-4 px-6'>
                    <h1 className='font-bold text-lg mb-4'>{product.title}</h1>
                    <p className='line-clamp-2 text-gray-700'>{product.description}</p>
                </div>
            </Link>
        )
    })

    const CategoriesOption = categories?.map((category, i) => {
        return (
            <option value={category.name} key={i}>{category.name}</option>
        )
    })

    return (
        loading ?
        <h1>Loading...</h1>
        :
        !err ?
        
        products ?
        <>
            <div className='w-full relative h-40'>
                <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)} className='block w-60 px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body absolute left-32 top-10 rounded-lg '>
                    <option value={''}>همه</option>
                    {CategoriesOption}   
                </select>
                <input 
                    type='text'
                    className='bg-gray-100 w-60 h-12 px-4 py-2 rounded-lg border absolute left-32 top-30'
                    onChange={handleChange}
                    placeholder='Search...'
                />
            </div>
            <div className='grid sm:grid-cols-2 lg:grid-cols-3 px-8 lg:px-20 py-20 gap-4'>
                {productsElement}
            </div>
        </>

        :

        <h1>Empty</h1>
        
        :
        
        <h1>{err}</h1>
    )
}
