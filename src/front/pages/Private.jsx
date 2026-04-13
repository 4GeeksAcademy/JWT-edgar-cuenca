import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Private = () => {
    const { store } = useGlobalReducer();
    const navigate = useNavigate();

    useEffect(() => {
        if (!store.token) navigate("/login");
    }, [store.token]);

    return (
        <div className="container mt-5 text-center">
            <h1>Área Privada</h1>
            <p>Si puedes ver esto, es porque estás logueado con éxito.</p>
        </div>
    );
};