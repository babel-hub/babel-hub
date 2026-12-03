import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { LuEye, LuEyeClosed } from "react-icons/lu";
import { supabase } from "../../auth/supabase.ts";
import api from "../../api/client.ts";
import { useAuth } from "../../auth/useAuth.ts";
import logo from "../../assets/images/logo.png";
import AuthButton from "../../components/auth/AuthButtons.tsx";

const ROLE_ROUTES: Record<string, string> = {
    principal: "/principal/dashboard",
    teacher: "/teacher/dashboard",
    student: "/student/dashboard",
    parent: "/parent/dashboard",
    admin: "/admin/dashboard",
};

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [passwordEye, setPasswordEye] = useState(false);
    const [loading, setLoading] = useState(false);

    const token = useAuth((s) => s.token);
    const user = useAuth((s) => s.user);
    const setAuth = useAuth((s) => s.setAuth);
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    if (token && user?.role && ROLE_ROUTES[user.role]) {
        return <Navigate to={ROLE_ROUTES[user.role]} replace />;
    }

    const handleLogin = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const { data, error: supaError } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (supaError || !data.session) {
                setError("La cuenta o la contraseña es incorrecta.");
                return;
            }

            const accessToken = data.session.access_token;
            localStorage.setItem("token", accessToken);

            const userResponse = await api.get("/user", {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            });

            const userData = userResponse.data.responseData;
            const targetRoute = ROLE_ROUTES[userData?.role];

            if (!targetRoute) {
                throw new Error(`Rol no reconocido: ${userData?.role}`);
            }

            queryClient.clear();
            setAuth(accessToken, userData);
            navigate(targetRoute, { replace: true });
        } catch (err) {
            console.error("LoginPage Error:", err);
            localStorage.removeItem("token");
            await supabase.auth.signOut().catch(() => {});
            setError("El login falló, vuelve a intentarlo.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gradient-to-b from-[#f7f7fb] to-[#f9f9fb] p-5 xl:p-10">
            <div className="mx-auto flex h-[calc(100dvh-2.5rem)] w-full max-w-7xl items-center justify-center bg-cover bg-center bg-no-repeat lg:bg-contain xl:h-[calc(100dvh-5rem)] xl:bg-cover">
                <div className="flex w-full max-w-xs flex-col items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow">
                    <Link
                        to="/"
                        className="flex w-full items-center justify-center gap-1 transition-opacity hover:opacity-85"
                    >
                        <div className="max-w-10 md:max-w-12">
                            <img
                                alt="Logo de Babel"
                                src={logo}
                                className="w-full"
                                fetchPriority="high"
                            />
                        </div>
                        <h1 className="text-2xl font-bold text-primary xl:text-3xl">Babel</h1>
                    </Link>

                    <div className="text-center">
                        <h3 className="mb-2 text-lg font-semibold text-primary md:font-bold lg:text-xl">
                            Iniciar Sesión
                        </h3>
                        <p className="max-w-64 text-xs text-gray-500">
                            Bienvenido de nuevo. Inicia sesión para conectar con tu comunidad educativa.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="flex w-full flex-col gap-7">
                        <div>
                            {error && (
                                <div className="rounded-lg bg-red-shadow p-3 text-center text-sm text-red-error">
                                    {error}
                                </div>
                            )}

                            <input
                                className="my-3 w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm text-custom-black focus:outline-none focus:ring-1 focus:ring-indigo-400 md:text-base"
                                placeholder="email@ejemplo.com"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            <div>
                                <div className="relative mb-2 w-full">
                                    <input
                                        className="w-full rounded-xl border border-gray-200 px-3 py-2.5 pr-11 text-sm text-custom-black focus:outline-none focus:ring-1 focus:ring-indigo-400 md:text-base"
                                        placeholder="Contraseña"
                                        required
                                        type={passwordEye ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        aria-label={passwordEye ? "Ocultar contraseña" : "Mostrar contraseña"}
                                        className="absolute top-1/2 right-3.5 -translate-y-1/2 cursor-pointer text-xl text-gray-500 transition-colors hover:text-gray-700"
                                        onClick={() => setPasswordEye((prev) => !prev)}
                                    >
                                        {passwordEye ? <LuEye /> : <LuEyeClosed />}
                                    </button>
                                </div>
                                <div className="flex justify-end">
                                    <button
                                        type="button"
                                        className="cursor-pointer text-xs text-primary underline transition-colors hover:text-primary-darker"
                                    >
                                        ¿Olvidaste tu contraseña?
                                    </button>
                                </div>
                            </div>
                        </div>

                        <AuthButton
                            type="submit"
                            disable={loading}
                            title="Acceder"
                        />
                    </form>
                </div>
            </div>
        </div>
    );
}