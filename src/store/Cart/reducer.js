//state ul initial al cart ului

export const initialState = {
  //initial nu avem produse in cart
  products: [],
};

//reducere ul primeste ca paratemetrii state ul , respectiv rezultatul apelului unei actiuni

export function cartReducer(state, action) {
  //evaluam tipurile de actiuni
  switch (action.type) {
    case 'ADD_TO_CART': {
      let updatedProducts;
      let newState;
      //verificam daca produsul continut in actiune exista deja in cart
      const foundProduct = state.products.find((product) => {
        return product.id === action.payload.id;
      });
      //mai sus verificam daca produsul este in cos , adica va returna true daca e adevarat

      //daca am gasit produsul ii marim quantity cu 1

      if (foundProduct) {
        //este nevoie sa modificam cantitatea dar fara sa modificam array ul initial
        //astfel folosim iar map
        updatedProducts = state.products.map((product) => {
          //daca produsul este cel cautat returnam un nou produs ce contine campurile produsului anterior dar cantitatea modificata
          if (foundProduct.id === product.id) {
            return {
              //continutul produsul din state ul anterior
              ...product,
              //cantitatea produsului din state ul anteriori
              quantity: product.quantity + 1,
            };
          } else {
            //daca produsul nu e cel cautat nu avem nimic de modificat deci il returnam
            return product;
          }
        });
      } else {
        updatedProducts = [
          ...state.products,
          {
            ...action.payload, //copiem toate prop produsului nou
            quantity: 1,
          },
        ];
      }

      //cream noul state ce contine produsele actualizate
      newState = {
        products: updatedProducts,
      };

      return newState;
    }

    case 'REMOVE_FROM_CART': {
      const filteredProducts = state.products.filter((product) => {
        return product.id !== action.payload;
      });
      const newState = {
        products: filteredProducts,
      };
      return newState;
    }
    //nu uitam
    default:
      return state;
  }
}
