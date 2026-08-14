import Navbar from "./components/Navbar"
import { Route,Routes } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Product from "./pages/Products"
import NotFound from "./components/NotFound"

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import HistoryButtons from "./components/HistoryButtons"
import ProductForm from "./pages/ProductForm"
import ProductDetail from "./pages/ProductDetail"
import ProductList from "./pages/ProductList"


function App(){

  return (
    <div>
    <Navbar />
    <HistoryButtons />

    <h1>Hello React</h1>
    <h2>pratice the week second starting</h2>
    

    <main>

     <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About  />} />

      <Route path="/product" element={<Product />} /> 
      <Route path="*" element={<NotFound />} />
      <Route path="/login" element={<Login />}/>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/product-detial" element={<ProductForm />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      <Route path="/products" element={<ProductList />} />

     </Routes>  
    </main>
    </div>
  )
}

export default App
