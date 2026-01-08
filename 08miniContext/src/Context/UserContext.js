import React from "react";
//an empty box” which can later be filled with shared data (e.g., user info).
const UserContext = React.createContext() //it is a method similar like useState

export default UserContext;

//we will wrap everyhing in usercontext

{/* <UserContext>
    <login></login>
    <card>
        <data></data>  //so now all will get access of the global provider context is nothing but a global variable
    </card>
</UserContext> */}