import React, { createContext, useEffect, useState } from 'react'

export const AuthContext = createContext();

function AuthContextProvider({ children }) {
    const [token, setToken] = useState(null)
    const [loading, setLoading] = useState(true)


    useEffect(() => {
        const token = localStorage.getItem('tkn');

        if (token) {
            setToken(token);
        }

        setLoading(false); // ✅ VERY IMPORTANT
    }, []);

    return (
        <AuthContext.Provider value={{
            token,
            setToken,
            loading
        }}>
            {children}

        </AuthContext.Provider>
    )
}

export default AuthContextProvider
