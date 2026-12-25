import React from 'react'

const ProductCart = ({product}) => {
    return (
        <div
            className="overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
        >
            <img
                src={product.image}
                alt={product.name}
                className="h-52 w-full object-cover"
            />

            <div className="p-5">
                <p className="text-sm text-blue-600">
                    {product.category}
                </p>

                <h2 className="mt-2 text-lg font-semibold">
                    {product.name}
                </h2>

                <p className="mt-2 text-xl font-bold">
                    ₹{product.price}
                </p>

                <button className="mt-4 w-full rounded-lg bg-blue-600 py-2 text-white hover:bg-blue-700">
                    Add to Cart
                </button>
            </div>
        </div>
    )
}

export default ProductCart