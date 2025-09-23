import React, { useContext, useEffect } from 'react'
import { authContext } from '../Context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const { token } = useContext(authContext);
    const navigate = useNavigate();
    useEffect(() => {
        if (!token){
            console.log("Not Authorized");
            navigate('/register');
        }
    }, [])
    return (
        <>
            {children}
        </>
    )
}

export default ProtectedRoute