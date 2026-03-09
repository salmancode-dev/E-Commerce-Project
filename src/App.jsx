import { Routes, Route } from "react-router-dom"
import { useContext } from "react"
import Navbar from "./Components/Navbar/Navbar"
import Home from "./Components/Pages/Home"
import Shop from "./Components/Pages/Shop"
import Cart from "./Components/Pages/Cart"
import Account from "./Components/Pages/Account"
import ProductDetail from "./Components/Pages/ProductDetail"
import Checkout from "./Components/Pages/Checkout"
import Success from "./Components/Pages/Success"
import Orders from "./Components/Pages/Orders"
import OrderDetail from "./Components/Pages/OrderDetail"


const App = () => {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/account" element={<Account />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success/>}/>
        <Route path="/orders" element={<Orders/>}/>
        <Route path="/orders/:id" element={<OrderDetail/>}/>
      </Routes>
</>
  )
}

export default App
