import React from 'react';
import '../styles/Login.css';

function Login() {
    return (
        <div className="login-container">
            <div className="login-box">
                <div className="login-header">
                    <h1>ProjetoZeta</h1>
                    <p>Dashboard TraderZIA</p>
                </div>
                <div className="error-message" role="alert">
                    Autenticação temporariamente indisponível: este repositório não contém uma rota ou contrato de sessão verificável. Nenhuma credencial será solicitada, enviada ou armazenada.
                </div>
                <div className="login-footer">
                    <p>Versão 1.1.0 - © 2026 ProjetoZeta</p>
                </div>
            </div>
        </div>
    );
}

export default Login;
