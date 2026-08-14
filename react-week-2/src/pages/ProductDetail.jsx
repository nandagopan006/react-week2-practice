
import { useParams } from "react-router-dom";
import { products } from "../utils/products";

function ProductDetail(){

    const  { id }=useParams()

    const product = products.find((p)=> p.id === Number(id));
     if (!product) {
    return <h2 style={{ textAlign: "center" }}>Product not found</h2>;
  }


 return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h2>Product Details Page</h2>

      <div style={{ fontSize: "20px", color: "purple" }}>
        <h1>Name : {product.name}</h1>
        <p><strong>Price:</strong> ${product.price}</p>
        <p><strong>Category:</strong> {product.category}</p>
        <p>{product.description}</p>
      </div>
    </div>
  );
}

export default ProductDetail;

