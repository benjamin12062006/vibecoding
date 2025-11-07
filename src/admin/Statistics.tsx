import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import supabase from "../supabase/client";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface Donation {
  created_at: string;
  amount: number; // Nuevo campo para el monto
}

const Statistics: React.FC = () => {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [minAmount, setMinAmount] = useState<number>(0); // Estado para el filtro por monto

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        const { data, error } = await supabase
          .from("donations")
          .select("created_at, amount"); // Incluir el campo amount

        if (error) {
          console.error("Error al obtener estadísticas:", error);
        } else {
          setDonations(data);
        }
      } catch (err) {
        console.error("Error inesperado:", err);
      }
    };

    fetchStatistics();
  }, []);

  const calculateMetrics = (timeframe: "week" | "month" | "year") => {
    const today = new Date();
    return donations.filter((donation) => {
      const donationDate = new Date(donation.created_at);
      if (timeframe === "week") {
        const oneWeekAgo = new Date(today);
        oneWeekAgo.setDate(today.getDate() - 7);
        return donationDate >= oneWeekAgo;
      } else if (timeframe === "month") {
        const oneMonthAgo = new Date(today);
        oneMonthAgo.setMonth(today.getMonth() - 1);
        return donationDate >= oneMonthAgo;
      } else if (timeframe === "year") {
        const oneYearAgo = new Date(today);
        oneYearAgo.setFullYear(today.getFullYear() - 1);
        return donationDate >= oneYearAgo;
      }
      return true;
    }).filter((donation) => donation.amount >= minAmount).length; // Filtrar también por monto
  };

  const chartData = {
    labels: ["Semana", "Mes", "Año"],
    datasets: [
      {
        label: "Cantidad de Donaciones",
        data: [
          calculateMetrics("week"),
          calculateMetrics("month"),
          calculateMetrics("year"),
        ],
        backgroundColor: "rgba(54, 162, 235, 0.5)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
      },
    ],
  };

  const exportToPDF = async () => {
    const element = document.querySelector("main"); // Seleccionar la sección principal
    if (!element) return;

    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("estadisticas.pdf");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar hideDonateButton={true} />
      <main className="flex-1 p-6">
        <button
          onClick={() => window.history.back()}
          className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition mb-4"
        >
          Regresar
        </button>
        <h1 className="text-3xl font-bold text-blue-800 mb-6">Estadísticas</h1>
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">
          <label className="block text-blue-600 font-semibold mb-2">Filtrar por Monto Mínimo:</label>
          <input
            type="number"
            value={minAmount}
            onChange={(e) => setMinAmount(parseFloat(e.target.value))}
            className="bg-white border border-gray-300 rounded py-2 px-4 w-full"
            placeholder="Monto mínimo"
          />
        </div>
        <div className="bg-white shadow-md rounded-lg p-6">
          <table className="table-auto w-full border-collapse border border-gray-300">
            <thead>
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-blue-600">Métrica</th>
                <th className="border border-gray-300 px-4 py-2 text-blue-600">Valor</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Donaciones esta semana</td>
                <td className="border border-gray-300 px-4 py-2">{calculateMetrics("week")}</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Donaciones este mes</td>
                <td className="border border-gray-300 px-4 py-2">{calculateMetrics("month")}</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Donaciones este año</td>
                <td className="border border-gray-300 px-4 py-2">{calculateMetrics("year")}</td>
              </tr>
            </tbody>
          </table>
          <div className="mt-6">
            <Bar
              data={chartData}
              options={{ responsive: true, plugins: { legend: { position: "top" } } }}
            />
          </div>
        </div>
        <div className="mt-6 bg-white shadow-md rounded-lg p-6 max-h-96 overflow-y-auto">
          <h2 className="text-xl font-bold text-blue-800 mb-4">Muro de Donaciones Públicas</h2>
          <ul className="space-y-4">
            {donations.map((donation, index) => (
              <li key={index} className="border border-gray-300 rounded-lg p-4">
                <p className="text-gray-800 font-semibold">Fecha: {new Date(donation.created_at).toLocaleDateString()}</p>
              </li>
            ))}
          </ul>
        </div>
        <button
          onClick={exportToPDF}
          className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition mb-4"
        >
          Exportar a PDF
        </button>
      </main>
      <footer className="mt-10 text-gray-400 text-base text-center bg-blue-800 py-4 text-white">&copy; {new Date().getFullYear()} Albergue Solidario. Todos los derechos reservados.</footer>
    </div>
  );
};

export default Statistics;
