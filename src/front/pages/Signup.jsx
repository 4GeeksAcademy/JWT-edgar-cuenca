import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Signup = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        const response = await fetch(import.meta.env.VITE_BACKEND_URL + "/api/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });
        if (response.ok) navigate("/login");
        else alert("Error creando usuario");
    };

    return (
        <form className="container mt-5" onSubmit={handleSignup}>
            <h2>Registro</h2>
            <input className="form-control mb-2" type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input className="form-control mb-2" type="password" placeholder="Contraseña" onChange={e => setPassword(e.target.value)} />
            <button className="btn btn-primary">Registrarse</button>
        </form>
    );
};