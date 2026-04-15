import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter, Route, Routes, Link} from 'react-router-dom'
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Makepayment from './components/Makepayment';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
      <header className="App-header">
        <h1>Sokogarden - Buy & Sell Online</h1>
      </header>

      <nav className='m-4'>
        <Link to='/' className='btn mx-2'>Home</Link>
        <Link to='/addproduct' className='btn mx-2'>Add Product</Link>
        <Link to='/signup' className='btn mx-2'>Sign up</Link>
        <Link to='/signin' className='btn mx-2'>Sign in</Link>
        
      </nav>

      <Routes>
        <Route path='/signup' element={<Signup />} />
        <Route path='/signin' element={<Signin />} />
        <Route path='/addproduct' element={<Addproduct />} />
        <Route path='/makepayment' element={<Makepayment />} />

        {/* this is the home page or the default page */}
        <Route path='/' element={<Getproduct />} />
      </Routes>

      




    </div>
    </BrowserRouter>
  );
}

export default App;
