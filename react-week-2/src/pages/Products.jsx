import { Link,useLocation } from "react-router-dom";

function Product(){


        const location =useLocation()
        const newProduct=location.state

    return (

        <div style={{ padding: "30px" }}>
      <h2>Products List</h2>

      {/* Show newly created product if present */}
      {newProduct ? (
        <div
          style={{
            border: "2px solid green",
            padding: "15px",
            borderRadius: "8px",
            backgroundColor: "#f0fff0",
            maxWidth: "300px",
          }}
        >
          <h3>🎉 Newly Added Product:</h3>
          <p><strong>Name:</strong>{newProduct.name}</p>
          <p><strong>Price:</strong>{newProduct.price}</p>
        </div>
      ) : (
        <p>No new product submitted yet.</p>
      )}

      <div style={{ marginTop: "20px" }}>
        <Link to="/add-product">← Add Another Product</Link>
      </div>
    </div>
  );
    
}

export default Product ;









