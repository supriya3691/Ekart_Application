import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import ContextApi from './Api/ContextApi.jsx'
// import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ContextApi/>
  </BrowserRouter>,
)
