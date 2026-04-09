import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Components/Home/Home';
import Layout from './Components/Layout/Layout';
import Register from './Components/Register/Register';
import Error from './Components/Error/Error';
import Login from "./components/Login/Login1";
import { Toaster } from 'react-hot-toast';
import AuthContextProvider from './Context/AuthContext';
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';
import Cart from './Components/Cart/Cart';
import ProductDetails from './Components/ProductDetails/ProductDetails';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import CartContextProvider from './Context/CartContext';
import Categories from './Components/Categories/Categories';
import WishList from './Components/WishList/WishList';
import WishlistContextProvider from './Context/WishListcontext';
import Checkout from './Components/Checkout/Checkout';
import AllOrders from './Components/Allorders/Allorders';
import Men from './Components/Men/Men';
import Women from './Components/Women/Women';
import Unisex from './Components/Unisex/Unisex';

function App() {

  const queryClient = new QueryClient();

  const router = createBrowserRouter([{
    path: "", element: <Layout />, children: [
      { path: "/", element: <Home /> },
      { path: "/home", element: <Home /> },
      { path: "/categories/:id", element: <Categories /> },
      { path: "register", element: <Register /> },
      { path: "/login", element: <Login /> },
      { path: "/cart", element: <Cart /> },
      { path: "/men", element: <Men /> },
      { path: "/women", element: <Women /> },
      { path: "/unisex", element: <Unisex /> },
      { path: "/wishlist", element: <WishList /> },
      { path: "/productDetail/:id", element: <ProductDetails /> },
      { path: "/allorders", element: <ProtectedRoute> <AllOrders /> </ProtectedRoute> },
      { path: "/checkout", element: <ProtectedRoute> <Checkout /> </ProtectedRoute> },
      { path: "*", element: <Error /> }
    ]
  }])

  return (<>
    <QueryClientProvider client={queryClient}>
      <AuthContextProvider>
        <WishlistContextProvider>
          <CartContextProvider>
            <Toaster />
            <RouterProvider router={router} />
          </CartContextProvider>
        </WishlistContextProvider>
      </AuthContextProvider>
    </QueryClientProvider>
  </>
  )
}

export default App
