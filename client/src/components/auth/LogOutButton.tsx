import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { LuLogOut } from "react-icons/lu";
import { supabase } from "../../auth/supabase.ts";
import { useAuth } from "../../auth/useAuth.ts";

export const LogOutButton = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [loading, setLoading] = useState(false);
    const logoutAction = useAuth((s) => s.logout);

    const handleLogout = async () => {
        setLoading(true);
        try {
            await supabase.auth.signOut();
        } catch (error) {
            console.error("Error logging out", error);
        } finally {
            queryClient.clear();
            logoutAction();
            setLoading(false);
            navigate("/login", { replace: true });
        }
    };

    return (
        <button
            onClick={handleLogout}
            type="button"
            disabled={loading}
            className={`flex w-full cursor-pointer items-center justify-start gap-2 rounded-xl p-2 text-sm text-red-500 hover:bg-gray-50 ${
                loading ? "cursor-not-allowed opacity-75" : ""
            }`}
        >
            <LuLogOut />
            Cerrar sesión
        </button>
    );
};

export default LogOutButton;