/* 

Conditional Rendering

Allows us to dynamically display different UI
components or content based on specific coditions. This enables us to create more interactive and responsive user experiences.



*/

import Cart from "./components/Cart"
import Password from "./components/Password"
import UserStatus from "./components/UserStatus";
import Weather from "./components/Weather";



function App() {


  return (
    <>
      {/*
      <Password 
       isValid={false}
       /> 

      */}

      {/*
      <Cart />
      */}

      {
        /*
        <Weather 
        temperature={46}
      />
        */
      }

      <UserStatus 
      loggedIn={true}
      isAdmin={false}

      />

    </>
  )
}

export default App;
