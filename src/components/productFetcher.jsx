import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setProducts } from '../redux/productSlice';

export default function ProductFetcher() {
    const dis=useDispatch();
    useEffect(()=>{
        fetch('./product.json')
        .then((res)=>res.json())
        .then((info)=>dis(setProducts(info)))
        .catch((err)=>console.log(err));
    },[])
    
  return (
    <div>

    </div>
  )
}
