import React from 'react';
import { useEffect, useState, useContext, useReducer } from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';

//importam actiunea de adaugare in cart
import { addToCart } from '../store/Cart/actions';
import { CartContext } from '../store/Cart/context';
import { ThemeContext } from '../store/Theme/context';
import { SetLightTheme, SetDarkTheme } from '../store/Theme/actions';

export function Home() {
  //utilizam valoarea oferita de context

  const { dispatch } = useContext(CartContext);

  const { themeState, themeDispatch } = useContext(ThemeContext);

  //cerem 4 produse de la api si actualizam stateul
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://www.cheapshark.com/api/1.0/deals?pageSize=4')
      .then((response) => response.json())
      .then((products) => {
        setProducts(products);
      });
  }, []);

  const theme = themeState.theme;

  function handleThemeChange() {
    let actionResult;
    //daca
    if (theme === 'light') {
      actionResult = SetDarkTheme();
      themeDispatch(actionResult);
    } else if (theme === 'dark') {
      actionResult = SetLightTheme();
      themeDispatch(actionResult);
    }
  }

  //afisam pe ecran produsele venite de la API

  //functie care se ocupa de adaugarea in cart a produsului
  function handleAddToCart(product) {
    //apelam actiunea cu payload ul aferent
    const actionResult = addToCart(product);
    dispatch(actionResult);
  }

  return (
    <div className={theme === 'light' ? 'bg-white' : 'bg-dark'}>
      <div className="d-flex flex-column align-items-center">
        {/* afisam numarul de produse din cart */}
        {/* afisam butonul */}
        <Button
          variant="outline-primary"
          className="mt-3"
          onClick={handleThemeChange}
        >
          Change Theme
        </Button>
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
      <Link to="/products">Vezi toate produsele</Link>
    </div>
  );
}
