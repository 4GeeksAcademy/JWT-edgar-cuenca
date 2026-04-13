import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        const response = await fetch(import.meta.env.VITE_BACKEND_URL + "/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });
        if (response.ok) {
            const data = await response.json();
            sessionStorage.setItem("token", data.token);
            dispatch({ type: "set_token", payload: data.token });
            navigate("/private");
        } else {
            alert("Credenciales inválidas");
        }
    };

    return (
        <form className="container mt-5" onSubmit={handleLogin}>
            <h2>Inicio de Sesión</h2>
            <input className="form-control mb-2" type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input className="form-control mb-2" type="password" placeholder="Contraseña" onChange={e => setPassword(e.target.value)} />
            <button className="btn btn-success">Entrar</button>
        </form>
    );
};