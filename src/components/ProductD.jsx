import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ProductD = () => {
  let productId = useParams()
  let [singleProducts, setSingleproducts] = useState({})

  let singleProduct = () => {
    axios.get(`https://dummyjson.com/products/${productId.id}`).then((res) => {
      setSingleproducts(res.data);
    })
  }
  useEffect(() => {
    singleProduct()
  }, [])

  return (
    <>
      <div className="py-[60px]">
        <div className="w-10/12 mx-auto">
          <img src={singleProducts.thumbnail} alt="" />
          <p className='pt-7'>{singleProducts.title}</p>
        </div>
      </div>

    </>
  )
}

export default ProductD