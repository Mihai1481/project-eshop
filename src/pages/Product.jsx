import React from 'react';
import Button from 'react-bootstrap/Button';
import { useParams } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';

import { CartContext } from '../store/Cart/context';
import { addToCart } from '../store/Cart/actions';

export function Product() {
  //preluam parametrii din url prin useParams

  let { id } = useParams(); // in url id este codificat
  //il decodam
  id = decodeURI(id);
  //cerem produsul de la api si actualizam state ul
  //cere
  const [product, setProduct] = useState({});

  useEffect(() => {
    fetch(`https://www.cheapshark.com/api/1.0/deals?id=${id}`)
      .then((response) => response.json())
      .then((product) => {
        setProduct(product);
      });
  }, [id]);

  const productInfo = product.gameInfo || {};
  const { thumb, name, salePrice, retailPrice } = productInfo;

  //vom modifica state ul cartului deci avem nevoie de dispatch
  const { dispatch } = useContext(CartContext);

  function handleAddToCart(product) {
    //apelam actiunea cu payload ul aferent
    const actionResult = addToCart(product);
    dispatch(actionResult);
  }

  return (
    <div className="d-flex my-3">
      <div className="w-50">
        <div>
          <img src={thumb} alt="" />
          <h1>{name}</h1>
        </div>
        <div className="w-50">
          <p>Pret intreg:{retailPrice}$</p>
          <p>
            Pret redus:<span className="text-danger">{salePrice}$</span>
          </p>
          <Button
            variant="success"
            onClick={() => {
              // construim payload ul si il pasam ca argument functiei care va apela actiunea addToCart
              handleAddToCart({
                id,
                image,
                name,
                price: retailPrice,
              });
            }}
          >
            Adauga in cos
          </Button>
        </div>
      </div>
    </div>
  );
}
