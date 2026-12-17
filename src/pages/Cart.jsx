import React from 'react';
import { useContext } from 'react';
import Button from 'react-bootstrap/Button';

// importam ce mai avem nevoie legat de Cart context

import { CartContext } from '../store/Cart/context';
import { removeFromCart } from '../store/Cart/actions';

export function Cart() {
  //extragem stateul si dispatch ul

  const { state, dispatch } = useContext(CartContext);

  function handleCartRemove(id) {
    //apelam actiunea cu payload ul aferent
    const actionResult = removeFromCart(id);
    //trimitem rezultatul actiunii catre reducer
    dispatch(actionResult);
  }

  return (
    <div>
      {/* afisam continul state ului cartului pe ecran */}
      {state.products.length === 0 ? (
        <p>Nu ai produse in cos</p>
      ) : (
        state.products.map((product) => {
          const totalProductsPrice = product.price * product.quantity;
          return (
            <div key={product.id} className="m-3">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <img src={product.image} alt="" />
                <strong>{product.name}</strong>
                <p>
                  {product.quantity} X {product.price}$ = {totalProductsPrice}$
                </p>
              </div>
              <Button
                variant="danger"
                onClick={() => handleCartRemove(product.id)}
              >
                Remove
              </Button>
            </div>
          );
        })
      )}
    </div>
  );
}
