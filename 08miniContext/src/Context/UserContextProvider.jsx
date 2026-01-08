import React from "react";
import UserContext from "./UserContext";

const UserProvider = ({ children }) => {

    //setUser is the function returned by useState to update user.
    const [user, setUser] = React.useState(null);

    return (
        //wraps around child components → gives them access to the user and setUser.
        <UserContext.Provider value={{ user, setUser }}>
            {children}//whatever you wrap inside will appear there.
        </UserContext.Provider>
    );
};

export default UserProvider;
