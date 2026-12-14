import React, { createContext, useState, useContext, useCallback, useMemo } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const clearError = useCallback(() => setError(null), []);

    const login = useCallback(async () => {
        clearError();
        const err = new Error('Autenticação desabilitada: o repositório não inclui uma rota ou contrato de sessão verificável.');
        setError(err.message);
        setIsAuthenticated(false);
        throw err;
    }, [clearError]);

    const logout = useCallback(() => {
        clearError();
        setUser(null);
        setIsAuthenticated(false);
    }, [clearError]);

    const value = useMemo(() => ({
        user,
        isAuthenticated,
        isLoading,
        error,
        login,
        logout,
        clearError
    }), [user, isAuthenticated, isLoading, error, login, logout, clearError]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth deve ser usado dentro de AuthProvider');
    }

    return context;
};
