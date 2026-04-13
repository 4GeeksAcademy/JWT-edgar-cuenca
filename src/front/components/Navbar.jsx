import { Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    return (
        <nav className="navbar navbar-light bg-light">
            <div className="container">
                <Link to="/"><span className="navbar-brand mb-0 h1">JWT App</span></Link>
                <div className="ml-auto">
                    {!store.token ? (
                        <>
                            <Link to="/login"><button className="btn btn-outline-primary me-2">Login</button></Link>
                            <Link to="/signup"><button className="btn btn-primary">Signup</button></Link>
                        </>
                    ) : (
                        <button className="btn btn-danger" onClick={() => {
                            dispatch({ type: "logout" });
                            navigate("/login");
                        }}>Logout</button>
                    )}
                </div>
            </div>
        </nav>
    );
};