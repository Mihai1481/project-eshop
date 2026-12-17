// StackBlitz ne obliga sa facem acest import in componentele de React.
import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// De retinut ca importul CSS-ului in acest mod este posibil cu ajutorul lui Webpack.
import './style.css';

// In cazul in care componenta este exportata fara default, o importam folosind acolade.
import { Home } from './pages/Home';
import { Cart } from './pages/Cart';
import { Product } from './pages/Product';
import { Products } from './pages/Products';
import { Header } from './components/Header';

//importam contextul creat

import {
  initialState as themeInitialState,
  themeReducer,
} from './store/Theme/reducer';
import { useState, useReducer } from 'react';
import { CartContext } from './store/Cart/context';
import { cartReducer, initialState } from './store/Cart/reducer';
import { ThemeContext } from './store/Theme/context';

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <>
        <Header />
        <Home />
      </>
    ),
  },
  {
    path: '/products',
    element: (
      <>
        <Header />
        <Products />
      </>
    ),
  },
  {
    path: '/product/:id',
    element: (
      <>
        <Header />
        <Product />
      </>
    ),
  },
  {
    path: '/cart',
    element: (
      <>
        <Header />
        <Cart />
      </>
    ),
  },
]);

export default function App() {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  //initializam reducerul pentru tema
  const [themeState, themeDispatch] = useReducer(
    themeReducer,
    themeInitialState
  );

  // cream valoarea pe care o vom pasa lui ThemeContext.Provider

  const cartContextValue = {
    state: state,
    dispatch: dispatch,
  };

  const themeContextValue = {
    themeState,
    themeDispatch,
  };
  return (
    //facem disponibile catre intreaga aplicatie state urilor globale precum si functiile ce modifica state urile globale
    <ThemeContext.Provider value={themeContextValue}>
      <CartContext.Provider value={cartContextValue}>
        <div className="App">
          <RouterProvider router={router} />
        </div>
      </CartContext.Provider>
    </ThemeContext.Provider>
  );
}
