import './App.css'
import {BrowserRouter} from "react-router-dom"
import Header from "./components/Header.jsx";
import AppRouter from "./components/AppRouter.jsx";
import Footer from "./components/Footer.jsx";

function App() {

  return (
      <BrowserRouter>
          <Header />
          <AppRouter/>
          <Footer />
      </BrowserRouter>
  )
}

export default App
