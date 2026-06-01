import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Private = () => {
    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    // Estado local para guardar los datos que nos mande el backend
    const [userData, setUserData] = useState(null);

    useEffect(() => {
        // 1. Si no hay token en el store, lo mandamos al login de inmediato
        if (!store.token) {
            navigate("/login");
            return; // Detenemos la ejecución aquí
        }

        // 2. Si hay token, consultamos el endpoint privado del backend
        const fetchPrivateData = async () => {
            try {
                const response = await fetch(import.meta.env.VITE_BACKEND_URL + "/api/private", {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        // Enviamos el token para que Flask nos deje pasar
                        "Authorization": `Bearer ${store.token}`
                    }
                });

                if (response.ok) {
                    const data = await response.json();
                    setUserData(data.user); // Guardamos la info del usuario en el estado
                } else {
                    // Si el token expiró o es falso, el backend responde con error
                    // Borramos el token inválido y mandamos al login
                    sessionStorage.removeItem("token");
                    dispatch({ type: "set_token", payload: null });
                    navigate("/login");
                }
            } catch (error) {
                console.error("Error en la petición:", error);
            }
        };

        fetchPrivateData();
    }, [store.token, navigate]); // Se vuelve a ejecutar si cambia el token

    return (
        <div className="container mt-5 text-center">
            <h1>Área Privada</h1>

            {/* Si ya cargaron los datos, se muestra la info, si no un mensaje de carga */}
            {userData ? (
                <div className="mt-4">
                    <p className="lead">Si puedes ver esto, es porque estás logueado con éxito y el backend validó tu token.</p>
                    <div className="alert alert-success d-inline-block text-start">
                        <h4>Datos recibidos del backend:</h4>
                        <ul className="mb-0">
                            <li><strong>ID:</strong> {userData.id}</li>
                            <li><strong>Email:</strong> {userData.email}</li>
                        </ul>
                    </div>
                </div>
            ) : (
                <p className="mt-4">Validando tu sesión con el servidor...</p>
            )}
        </div>
    );
};