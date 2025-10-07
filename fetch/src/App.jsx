import { Routes, Route } from "react-router-dom"
import Create from "./pages/Create"
import Layout from "./pages/Layout"
import Products from "./pages/Products"
import Update from "./pages/Update"
import Navbar from "./components/Navbar"
import Abaut from "./pages/Abaut"


const App = () => {
  return (
    <div className="bg-white dark:bg-gray-800 text-black dark:text-white">
    
    
      <Routes>
        <Route path="/" element={<Layout />}>
        <Route path="/products" element={<Products />} />
        <Route path="/create" element={<Create />} />
        <Route path="/products/:id" element={<Update />} />
        </Route>
      </Routes>

      <Navbar />
      <Abaut />
       
    </div>
  )
}

export default App