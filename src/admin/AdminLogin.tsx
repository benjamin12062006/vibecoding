import React from "react";
import Navbar from "../components/Navbar";
import { SignIn } from "@clerk/clerk-react";

const AdminLogin: React.FC = () => (
  <div className="min-h-screen bg-gray-100 flex flex-col">
    <Navbar />
    <main className="flex-1 flex items-center justify-center">
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-blue-800 mb-6 text-center">Iniciar Sesión</h1>
        <SignIn path="/admin/login" routing="path" redirectUrl="/admin" />
      </div>
    </main>
    <footer className="mt-10 text-gray-400 text-base text-center bg-blue-800 py-4 text-white">&copy; {new Date().getFullYear()} Albergue Solidario. Todos los derechos reservados.</footer>
  </div>
);

export default AdminLogin;
