import { products } from "../utils/products";
import { useNavigate } from "react-router-dom";
function ProductList(){

    const navigate=useNavigate()

    function handleProductClick(id){

        navigate(`/products/${id}`)
    }

    
    return (
    <div style={{ padding: "30px" }}>
      <h2>All Products</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
              maxWidth: "350px",
            }}
          >
            <h3>{p.name}</h3>
            <p><strong>Price:</strong> ${p.price}</p>
            <p><strong>Category:</strong> {p.category}</p>
            <p>{p.description}</p>

            {/* Button that calls handleProductClick with the product's ID */}
            <button
              onClick={()=> handleProductClick(p.id)}
              style={{
                backgroundColor: "#007bff",
                color: "#fff",
                border: "none",
                padding: "8px 12px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
