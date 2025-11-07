import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate, useParams } from "react-router-dom";
import supabase from "../supabase/client";

const DonorDetails: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [donor, setDonor] = useState<{ donor_name: string; donor_email: string; donor_phone: string; created_at: string; amount: number } | null>(null);

  useEffect(() => {
    const fetchDonorDetails = async () => {
      try {
        const { data, error } = await supabase
          .from("donations")
          .select("donor_name, donor_email, donor_phone, created_at, amount") // Incluir el campo amount
          .eq("id", id)
          .single();

        if (error) {
          console.error("Error al obtener detalles del donante:", error);
        } else {
          setDonor(data);
        }
      } catch (err) {
        console.error("Error inesperado:", err);
      }
    };

    fetchDonorDetails();
  }, [id]);

  const handleDeleteDonor = async () => {
    try {
      const { error } = await supabase
        .from("donations")
        .delete()
        .eq("id", id);

      if (error) {
        console.error("Error al eliminar el donante:", error);
        alert("No se pudo eliminar el donante. Inténtalo de nuevo.");
      } else {
        alert("Donante eliminado correctamente.");
        navigate("/admin");
      }
    } catch (err) {
      console.error("Error inesperado:", err);
      alert("Error inesperado. Inténtalo de nuevo.");
    }
  };

  if (!donor) {
    return <p>Cargando detalles del donante...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-blue-800 mb-6">Detalles del Donante</h1>
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-2xl font-bold text-blue-600 mb-4">{donor.donor_name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 shadow rounded-lg p-4">
              <p className="text-gray-800 font-semibold">Email:</p>
              <p className="text-gray-600">{donor.donor_email}</p>
            </div>
            <div className="bg-gray-50 shadow rounded-lg p-4">
              <p className="text-gray-800 font-semibold">Teléfono:</p>
              <p className="text-gray-600">{donor.donor_phone}</p>
            </div>
            <div className="bg-gray-50 shadow rounded-lg p-4">
              <p className="text-gray-800 font-semibold">Fecha:</p>
              <p className="text-gray-600">{new Date(donor.created_at).toLocaleDateString()}</p>
            </div>
            <div className="bg-gray-50 shadow rounded-lg p-4">
              <p className="text-gray-800 font-semibold">Monto:</p>
              <p className="text-gray-600">{donor.amount.toFixed(2)} Bs.</p>
            </div>
          </div>
          <div className="flex space-x-4 mt-6">
            <button
              onClick={() => navigate("/admin")}
              className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
            >
              Regresar
            </button>
            <button
              onClick={handleDeleteDonor}
              className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition"
            >
              Eliminar Donante
            </button>
          </div>
        </div>
      </main>
      <footer className="mt-10 text-gray-400 text-base text-center bg-blue-800 py-4 text-white">&copy; {new Date().getFullYear()} Albergue Solidario. Todos los derechos reservados.</footer>
    </div>
  );
};

export default DonorDetails;
