import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Layout from './Layout'
import About from './pages/About'
import ProductD from './components/ProductD'

let router = createBrowserRouter(createRoutesFromElements(
  <Route element={<Layout></Layout>}>
    <Route index element={<Home></Home>}></Route>
    <Route path='about' element={<About></About>}></Route>
    <Route path='product/:id' element={<ProductD></ProductD>}></Route>
  </Route>
))

function App() {
  
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
   
  )
}

export default App
