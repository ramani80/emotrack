import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AuthWrapper = ({ allowedRoles, children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const verifyUser = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/managerdash");
                return;
            }

            try {
                const response = await axios.get("/api/auth/verify", {
                    headers: { Authorization: `Bearer ${token}` },
                });

                if (response.data && allowedRoles.includes(response.data.role)) {
                    setUser(response.data);
                } else {
                    navigate("/unauthorized");
                }
            } catch (error) {
                console.error("Auth check failed:", error);
                navigate("/login");
            } finally {
                setLoading(false);
            }
        };

        verifyUser();
    }, [allowedRoles, navigate]);

    if (loading) return <div>Loading...</div>;

    return user ? children : null;
};

export default AuthWrapper;
