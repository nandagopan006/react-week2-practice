import Navbar from "./components/Navbar"
import { Route,Routes } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Product from "./pages/Products"
import NotFound from "./components/NotFound"


function App(){

  return (
    <div>
    <Navbar />


    <h1>Hello React</h1>
    <h2>pratice the week second starting</h2>
    

    <main>

     <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About  />} />

      <Route path="/product" element={<Product />} /> 
      <Route path="*" element={<NotFound />} />

     </Routes>
    </main>
    </div>
  )
}

export default App
