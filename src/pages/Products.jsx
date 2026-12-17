import React from 'react';
import { useEffect, useState, useContext } from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
import { CartContext } from '../store/Cart/context';
import { addToCart } from '../store/Cart/actions';

export function Products() {
  //cerem 4 produse de la api si actualizam stateul
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://www.cheapshark.com/api/1.0/deals')
      .then((response) => response.json())
      .then((products) => {
        setProducts(products);
      });
  }, []);

  //afisam pe ecran produsele venite de la API

  //vom modifica state ul cartului deci avem nevoie de dispatch
  const { dispatch } = useContext(CartContext);

  function handleAddToCart(product) {
    //apelam actiunea cu payload ul aferent
    const actionResult = addToCart(product);
    dispatch(actionResult);
  }

  return (
    <div>
      <div className="d-flex flex-column align-items-center">
        {products.map((product) => {
          return (
            <Card
              key={product.dealID}
              style={{ width: '18rem' }}
              className="m-3"
            >
              {/* functia encodeURI transforma caractere care nu sunt acceptate in URL */}
              <Link
                to={`/product/${encodeURI(product.dealID)}`}
                className="text-dark"
              >
                <Card.Img variant="top" src={product.thumb}></Card.Img>
                <Card.Body>
                  <Card.Title>{product.Title}</Card.Title>
                  <Card.Text className="text-danger">
                    {product.salePrice}$
                  </Card.Text>
                </Card.Body>
              </Link>
              <Button
                variant="success"
                onClick={() => {
                  // construim payload ul si il pasam ca argument functiei care va apela actiunea addToCart
                  handleAddToCart({
                    id: product.dealID,
                    image: product.thumb,
                    name: product.title,
                    price: product.salePrice,
                  });
                }}
              >
                Adauga in cos.
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
