import type { Product } from "../../app/models/product"
import ProductList from "./ProductList";


type Props={
    catalogProducts:Product[];
   
}
export default function Catalog({catalogProducts}:Props) {


  return (

    <>
    < ProductList  productListProducts={catalogProducts}/>

    
      </>

  )
}