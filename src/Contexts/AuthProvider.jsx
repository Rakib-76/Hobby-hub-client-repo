// import { createContext } from "react";
import React, { createContext, useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import app from "../Firebase/Firebase.config";

export const AuthContext = createContext();

const auth = getAuth(app);



const AuthProvider = ({children}) => {
  const [user,setUser] = useState(null);
  console.log(user);


   const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
       
    };

       const updateUser = (updatedData) => {
        return updateProfile(auth.currentUser, updatedData);
    };

        const signIn = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    };


     const logOut = () => {

        return signOut(auth);
    }


     useEffect(() => {
        // Here the onAUthStateChanged function two parameter one is auth another is a function 
        const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            // here the currentUser is by default parameter it must be used
            setUser(currentUser)
            
            // it grab my input data and show from firebase
        });
        return () => {
            unSubscribe();
        };
    }, [])


    const authData ={
        createUser,
        user,
        setUser,
        logOut,
        signIn,
        updateUser
    };



    return (
      <AuthContext value={authData}>
        {children}
      </AuthContext>
    );
};

export default AuthProvider;