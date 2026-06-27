import { useEffect, useState } from "react"
import type { Product } from "../models/product";
import Catalog from "../../features/catalog/Catalog";
import { Button, Container, Typography } from "@mui/material";


function App() {

  const[products, setProducts]=useState<Product[]>([]);

  useEffect(() =>{

    fetch('https://localhost:8000/api/products')
    .then(response => response.json())
    .then(data => setProducts(data))

  },[])


// const addProduct =() =>{
//   setProducts(prevState => [...prevState,{name:"Product3" + (prevState.length +1), price: 400.00,description:"This is product 3"}])
  
// }

const addProduct= () => {
    setProducts((existingProducts) => [...existingProducts, 
      { id: existingProducts.length +1,
        name: 'product' + (existingProducts.length + 1),
        price: (existingProducts.length * 100) + 100,
        quantityInStock: 100,
        description:'test',
        pictureUrl:'https://picsum.photo/200',
        type:'test',
        brand:'test'
      }])
  }
  // function addproducts(){
  //   setProducts([...products, {name:"Product 1", price: 100.00, description: "This is product 1"}])
  // }

  return (
    <Container maxWidth='xl'>
      
      <Typography variant='h4'>Re-store</Typography>
      <Button variant='contained' onClick={() => addProduct()}>Add Product</Button>
      <Catalog catalogProducts= {products} />
      </Container>
  )
}

export default App
