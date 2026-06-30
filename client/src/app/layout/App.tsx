import { useEffect, useState } from "react"
import type { Product } from "../models/product";
import Catalog from "../../features/catalog/Catalog";
import {  Box, Container, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import NavBar from "./NavBar";


function App() {

  const[products, setProducts]=useState<Product[]>([]);

   const[darkMode,setDarkMode]= useState(false);



  // const darkMode = true;
  const palleteType = darkMode ? 'dark' : 'light';

  const theme = createTheme({
    palette:{
      mode:palleteType,
      background:{
        default:(palleteType ==='light') ? '#eaeaea' : '#121212'
      }
    }
  })


  useEffect(() =>{

    fetch('https://localhost:8000/api/products')
    .then(response => response.json())
    .then(data => setProducts(data))

  },[])


// const addProduct =() =>{
//   setProducts(prevState => [...prevState,{name:"Product3" + (prevState.length +1), price: 400.00,description:"This is product 3"}])
  
// }


  // function addproducts(){
  //   setProducts([...products, {name:"Product 1", price: 100.00, description: "This is product 1"}])
  // }

  const toggleDarkMode =() =>{
    setDarkMode(!darkMode)
  }

  return (
  
    <ThemeProvider theme={theme}>
      <CssBaseline/>
    <NavBar toggleDark ={toggleDarkMode} dark={darkMode}/>
  
    <Box
    sx= {{
      minHeight:'100vh',
      background: darkMode ? 
      'radial-gradient(circle, #1e3aBa, #111B27)'
      :'radial-gradient(circle, #baecf9, #f0f9ff)',
      py:6
    }}
    >
        <Container maxWidth='xl' sx={{mt:14}}>
        <Catalog catalogProducts= {products} />
        </Container>

    </Box>
   
      </ThemeProvider>
  )
}

export default App
