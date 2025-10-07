import React from 'react'

const HomePage = () => {
    const products=[
        { id: 1, name: "Smartphone", price: "₹15,999", image: "/public/smartphone.avif" },
    { id: 2, name: "Headphones", price: "₹2,499", image: "/public/headphone.avif" },
    { id: 3, name: "Sneakers", price: "₹3,999", image: "/public/sneakers.avif" },
    { id: 4, name: "Smartwatch", price: "₹4,499", image: "/public/smartwatch.avif" },
    ]
  return (
    <>
    <div className='bg-gray-50 h-145'>
        {/* hero section */}
        <section className='bg-white shadow-md py-6 text-center'>
            <h1 className='text-4xl font-bold text-gray-700'>Welcome to my shop</h1>
        <p className='mt-4 text-gray-500'>Shop the latest products with amazing deals</p>
        </section>

        {/* products section */}
        <section className='py-4 px-8'>
            <h2 className="text-2xl font-semibold text-gray-700 mb-8 text-center">Featured Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                {products.map((prod)=>(
                    <div key={prod.id} className="bg-white shadow-md rounded-xl p-4 text-center">
                        <img src={prod.image} alt={prod.name} className="w-full h-50 object-cover rounded-lg" />
                        <h3 className="mt-4 text-lg font-semibold text-gray-700">{prod.name}</h3>
                        <p className="text-gray-500">{prod.price}</p>
                        <button className="mt-4 w-full bg-gray-700 text-white py-2 rounded-lg hover:bg-gray-800">Add to Cart</button>
                    </div>
                ))}
            </div>
        </section>
    </div>
    </>
  )
}

export default HomePage