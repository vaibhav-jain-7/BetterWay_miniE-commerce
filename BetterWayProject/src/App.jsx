import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css'
import Home from "./Pages/Home.jsx"
import {AppProvider} from './Store.jsx';
import Cart from './Pages/Cart.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element:<Home/>,
  },
  {
    path: "/Cart",
    element:<Cart/>,
  }
]);


function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  );
}

export default App
