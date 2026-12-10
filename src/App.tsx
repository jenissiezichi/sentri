import Landing from './pages/Landing.tsx'
import Login from './pages/Login.tsx'
import Register from './pages/Reigister.tsx'
import {BrowserRouter, Routes, Route} from "react-router";
import Transfer from "./pages/Transfer.tsx";
import Home from "./pages/Home.tsx";

export default function App (){
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing/>} />
          <Route path="/login" element={<Login/>} />
            <Route path="/register" element={<Register/>}/>
            <Route path="/transfer" element={<Transfer/>}/>
            <Route path="/home" element={<Home/>}/>
        </Routes>

      </BrowserRouter>
  )
}