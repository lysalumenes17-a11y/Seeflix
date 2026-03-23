import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from "./pages/Home";
import Media from './pages/Media';
import Contact from './pages/Contact';
import About from './pages/About';
import Footer from './components/Footer';

function App() {
  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Media" element={<Media/>}/>
      <Route path="/About" element={<About/>}/>
      <Route path="/Contact" element={<Contact/>}/>
     </Routes>

     <Footer/>
     </BrowserRouter>
    
  
    
    </>
   
  );
}

export default App;
