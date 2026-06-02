
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import myStore from './redux/store'; 
import ProductFetcher from './components/productFetcher';   
import ProductDisplay from './components/productDidplay';   
import ProductDetail from './components/detailsProduct'; 
import NavBar from './components/navBar';
import Home from './components/home';
import ProductInCart from './components/productInCart';
import ContactForm from './components/contact';
import Branch from './components/branch';
import Payed from './components/payed';

function App() {
  return (
    <Provider store={myStore}>
      <ProductFetcher />
      <NavBar></NavBar>
      <Routes>
       
        <Route path='/' element={<Home/>}/>
        <Route path='/product' element={<ProductDisplay />} />
        <Route path='/productInCart' element={<ProductInCart/>}/>
        <Route path='/detailsProduct/:id' element={<ProductDetail />} />
        <Route path='/productDisplay' element={<ProductDisplay/>}></Route>
        <Route path='/contact' element={<ContactForm/>} />
        <Route path='/branchs' element={<Branch />} />
        <Route path='/payed' element={<Payed />} />


      </Routes>

    </Provider>
  );
}
export default App