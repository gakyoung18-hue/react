import React from 'react'
import {BrowserRouter, Route,Routes} from'react-router-dom';
import Sub1 from './wiews/Sub1';
import HomeView from './wiews/HomeView';

const App = () => {
  return (
 <BrowserRouter>
   <Routes>
     <Route path='/' element={<HomeView />} />
     <Route path='/Sub1' element={<Sub1 />} />
   </Routes>
  </BrowserRouter>
  )
}


export default App
