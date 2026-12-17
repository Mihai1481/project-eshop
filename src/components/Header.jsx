import React from 'react';
import { Link } from 'react-router-dom';
//importam componentele necesare
import { useContext } from 'react';
import { CartContext } from '../store/Cart/context';

export function Header() {
  //extragem state ul din context

  const { state } = useContext(CartContext);

  //setam valoarea claselor

  //setam valaorea temei corespunzator

  return (
    <header>
      <div className="d-flex justify-content-between mx-4">
        <Link to="/">Acasa</Link>
        <div>
          <Link to="/products" className="p-3">
            Produse
          </Link>

          <Link to="/cart">
            Cos<span>({state.products.length})</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
