import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import supabase from "../supabase/client";

interface Donation {
  id: number; // Asegúrate de que el ID esté incluido en la interfaz
  donor_name: string;
  created_at: string;
  amount: number; // Nuevo campo para el monto
}

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [donations, setDonations] = useState<Donation[]>([]);
  const [minAmount, setMinAmount] = useState<number>(0); // Estado para el filtro por monto

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const { data, error } = await supabase
          .from("donations")
          .select("id, donor_name, created_at, amount"); // Incluir el campo amount

        if (error) {
          console.error("Error al obtener donaciones:", error);
        } else {
          setDonations(data);
        }
      } catch (err) {
        console.error("Error inesperado:", err);
      }
    };

    fetchDonations();
  }, []);

  const totalDonations = donations.length;

  const filteredDonations = donations
    .filter((donation) => {
      const today = new Date();
      const donationDate = new Date(donation.created_at);
      if (filter === "week") {
        const oneWeekAgo = new Date(today);
        oneWeekAgo.setDate(today.getDate() - 7);
        return donationDate >= oneWeekAgo;
      } else if (filter === "month") {
        const oneMonthAgo = new Date(today);
        oneMonthAgo.setMonth(today.getMonth() - 1);
        return donationDate >= oneMonthAgo;
      } else if (filter === "year") {
        const oneYearAgo = new Date(today);
        oneYearAgo.setFullYear(today.getFullYear() - 1);
        return donationDate >= oneYearAgo;
      }
      return true;
    })
    .filter((donation) => donation.amount >= minAmount); // Filtrar también por monto

  const formatDateToSpanish = (date: string): string => {
    return new Date(date).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <Navbar hideDonateButton={true} />
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-blue-400 mb-6">Panel de Administración</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-gray-800 shadow-md rounded-lg p-4">
            <h2 className="text-xl font-semibold text-blue-400">Total de Donaciones</h2>
            <p className="text-2xl font-bold text-white">{totalDonations}</p>
          </div>
          <div className="bg-gray-800 shadow-md rounded-lg p-4">
            <h2 className="text-xl font-semibold text-blue-400">Actualizar QR</h2>
            <button
              onClick={() => navigate("/admin/update-qr")}
              className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
            >
              Ir a Actualizar QR
            </button>
          </div>
          <div className="bg-gray-800 shadow-md rounded-lg p-4">
            <h2 className="text-xl font-semibold text-blue-400">Estadísticas</h2>
            <button
              onClick={() => navigate("/admin/statistics")}
              className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
            >
              Ver Estadísticas
            </button>
          </div>
        </div>
        <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-blue-400 font-semibold mb-2">Filtrar por Fecha:</label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-gray-700 border border-gray-600 rounded py-2 px-4 w-full text-white"
            >
              <option value="all">Todos</option>
              <option value="week">Última Semana</option>
              <option value="month">Último Mes</option>
              <option value="year">Último Año</option>
            </select>
          </div>
          <div>
            <label className="block text-blue-400 font-semibold mb-2">Filtrar por Monto Mínimo:</label>
            <input
              type="number"
              value={minAmount}
              onChange={(e) => setMinAmount(parseFloat(e.target.value))}
              className="bg-gray-700 border border-gray-600 rounded py-2 px-4 w-full text-white"
              placeholder="Monto mínimo"
            />
          </div>
        </div>
        <div className="bg-gray-800 shadow-md rounded-lg p-4 overflow-y-auto max-h-96">
          <h2 className="text-xl font-semibold text-blue-400 mb-4">Donaciones Filtradas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filteredDonations.map((donation, index) => (
              <div key={index} className="bg-gray-700 shadow rounded-lg p-4">
                <h3 className="text-lg font-bold text-blue-400">{donation.donor_name}</h3>
                <p className="text-gray-300">Fecha: {formatDateToSpanish(donation.created_at)}</p>
                <p className="text-gray-300">Monto: {donation.amount.toFixed(2)} Bs.</p>
                <button
                  onClick={() => navigate(`/admin/donor-details/${donation.id}`)}
                  className="mt-2 bg-blue-600 text-white py-1 px-3 rounded hover:bg-blue-700 transition"
                >
                  Ver Detalles
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
      <footer className="mt-10 text-gray-400 text-base text-center bg-gray-950 py-4 text-white">&copy; {new Date().getFullYear()} Albergue Solidario. Todos los derechos reservados.</footer>
    </div>
  );
};


export default AdminDashboard;
