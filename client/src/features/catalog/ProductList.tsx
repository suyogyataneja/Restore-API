import { Box } from "@mui/material"
import type { Product } from "../../app/models/product"
import ProductCard from "./ProductCard"

type Props={
productListProducts:Product[]

}

export default function ProductList({productListProducts}:Props) {


    return (
        
        <Box sx={{display:'flex', flexWrap:'wrap', gap:3, justifyContent:'center'}}>
        {productListProducts.map(item =>(
          <ProductCard key={item.id} product={item}  />
        ))}
      </Box>
       
    )
}
