import React from 'react'
import { Navigate , Outlet} from 'react-router-dom'

function PrivateRoutes({children}) {
    const users = JSON.parse(localStorage.getItem("usersList")) || [];
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

          if (!users) 
          {
        //   alert("Please register first!");
          return <Navigate to="/register" />
          }
              
          if(!loggedInUser){
            // alert("first logged in!!")
            return <Navigate to="/login" />;
          }

            return children;

}

export default PrivateRoutes
