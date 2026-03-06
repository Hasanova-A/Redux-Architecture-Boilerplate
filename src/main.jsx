import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import configureStore from './tools/store/configureStore';
import { productAddAction } from './tools/actions/productAction';
import { categoryAddAction } from './tools/actions/categoryAction';


const store = configureStore();


// store.subscribe(()=>{
//   console.log(store.getState());
// })


store.dispatch(productAddAction({ id: 1, title: "Bagel Bites Cheese & Pepperoni", price: 2.49, discount: 67, category: "Frozen Foods" }));
store.dispatch(productAddAction({ id: 2, title: "Dark Chocolate Mocha Nut Bar", price: 4.49, discount: 59, category: "Snacks" }));
store.dispatch(productAddAction({ id: 3, title: "Steamfresh Broccoli Cuts", price: 4.19, discount: 19, category: "Vegetables" }));
store.dispatch(productAddAction({ id: 4, title: "Frozen Langostino Lobster", price: 11.24, discount: 23, category: "Seafood" }));
store.dispatch(productAddAction({ id: 5, title: "Organic Strawberry Pack", price: 3.99, discount: 33, category: "Fruits" }));
store.dispatch(productAddAction({ id: 6, title: "Vanilla Ice Cream Tub", price: 5.5, discount: 21, category: "Frozen Foods" }));
store.dispatch(productAddAction({ id: 7, title: "Cheddar Cheese Potato Chips", price: 1.99, discount: 33, category: "Frozen Foods" }));
store.dispatch(productAddAction({ id: 8, title: "Atlantic Salmon Fillet", price: 2.49, discount: 67, category: "Seafood" }));


store.dispatch(categoryAddAction({ id: 1, title: "Fruits" }));
store.dispatch(categoryAddAction({ id: 2, title: "Frozen Foods" }));
store.dispatch(categoryAddAction({ id: 3, title: "Seafood" }));
store.dispatch(categoryAddAction({ id: 4, title: "Vegetables" }));
store.dispatch(categoryAddAction({ id: 5, title: "Snacks" }));



console.log("Yekun Store:", store.getState());



createRoot(document.getElementById('root')).render(
  <StrictMode>
      <h1>Hello</h1>
  </StrictMode>,
)