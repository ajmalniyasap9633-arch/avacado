import { useEffect, useState } from "react";
import { Route,Routes } from "react-router-dom";
import { Home } from "./assets/screens/Home";
import { Cart } from "./assets/screens/Cart";
import { Loading } from "./assets/screens/Loading";


function App() {
function handleRemove(productId){
 const updatecart=cart.filter((item)=>item.id !== productId);
 setCart(updatecart);
 
}
  const [isLoading, setIsLoading] = useState(true);

 const [cart,setCart]=useState([])

  useEffect(() => {

    const timer = setTimeout(() => {

      setIsLoading(false);

    }, 2000);


    return () => {

      clearTimeout(timer);

    };

  }, []);


  // Loading screen

  if (isLoading) {

    return <Loading />;

  }

return(
  <Routes>
    <Route
    path="/"
    element={
 <Home
     cart={cart}
     setCart={setCart}
    />
    }
    />
     <Route
     path="/cart"
     element={
       <Cart
      cart={cart}
      onRemove={handleRemove}
    
      />
     }
     />
  </Routes>
)
}


export default App;