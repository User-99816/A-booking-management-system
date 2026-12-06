import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import App from './App.jsx'
import {BrowserRouter , Routes , Route} from "react-router-dom";
import Bookings from './Bookings.jsx';
import Rooms from './Rooms.jsx'
import Guests from './Guests.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <BrowserRouter>
    <Routes>
      <Route path='/'  element={<App />}/>
      <Route path='/dashboard' element={<App />} />
      <Route path='/bookings'  element={<Bookings />}/>
      <Route path='/room'  element={<Rooms />} />
      <Route path='/guests' element={<Guests />}/>
    </Routes>
    </BrowserRouter>

    
  </StrictMode>,
)
