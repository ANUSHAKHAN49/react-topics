import React, { useEffect, useState } from 'react';
import Productcard from '../component/Productcard';

const Product = () => {

    const [products , setProducts] = useState ([])
 
 function getProducts  (){ 
 fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then((data) => {
    console.log(data)
    setProducts(data)
  })
  .catch((error) => console.error ('Error fetching products' , error) )
 }

 useEffect (() =>{
  getProducts()
 }, []);

 const addProducts = (newProd) => {
  const updatedprod = [newProd , ...products]
setProducts(updatedprod)
 }


  return(
  <div style={{display:'flex',flexWrap:'wrap',gap:'150px'}}>
{products.map ((prod , index) =>(
 <Productcard  
 data = {prod}
 key = {index}
 addProducts ={addProducts}
 />
)

)}



  </div>

    )
};
export default Product;