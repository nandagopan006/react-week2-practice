

import { useNavigate } from "react-router-dom"
import { useState } from "react"

function ProductForm(){

    const [name,setName]=useState()
    const [price,setPrcie]=useState()

    const navigate=useNavigate()

    function handleName(event){
        setName(event.target.value)
        
    }
    function handlePrice(event){
        setPrcie(event.target.value)
    }

    function handleSumbit(e){
        e.preventDefault();

        navigate("/product",
            { state:{
                name:name,
                price : price
            }}
        )
    }


    return (

        <div style={{ padding: "30px", maxWidth: "400px", margin: "0 auto" }}>
      <h2>Add New Product</h2>

      <form onSubmit={handleSumbit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {/* Product Name Input */}
        <div>
          <label htmlFor="name">Product Name: </label>
          <input
            id="name"
            type="text"
            value={name}
           onChange={handleName}
            placeholder="e.g. Wireless Mouse"
            required
          />
        </div>

        {/* Price Input */}
        <div>
          <label htmlFor="price">Price ($): </label>
          <input
            id="price"
            type="number"
            value={price}
            onChange={handlePrice}
            placeholder="e.g. 29.99"
            required
          />
        </div>

        {/* Submit Button */}
        <button type="submit">Save Product</button>
      </form>
    </div>
  );
    

}
export default ProductForm;
