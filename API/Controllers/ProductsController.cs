using Microsoft.AspNetCore.Mvc;   
using API.Entities;

[Route("api/[controller]")]
[ApiController]
public class ProductsController( StoreContext context) : ControllerBase
{
    // private readonly StoreContext context;

    [HttpGet]
    public ActionResult<List<Product>> GetProducts()
    {
        return context.Products.ToList();

    }    

    [HttpGet("{id}")]
    public ActionResult<Product> GetProduct(int id){

        var product = context.Products.Find(id);

        if(product == null) return NotFound();
        return product;

    }
}