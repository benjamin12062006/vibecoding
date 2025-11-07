import React, { useEffect, useState } from 'react';
import supabase from '../supabase/client';
import firebase from '../firebase/firebase';
import Navbar from '../components/Navbar';

const DonationsDashboard: React.FC = () => {
  const [qrImage, setQrImage] = useState<string | null>(null);
  const [donations, setDonations] = useState<{ 
    id: number; 
    donor_name: string; 
    phone?: string; 
    email?: string; 
    is_public: boolean; 
    created_at: string; 
    amount: number; // Nuevo campo para el monto
  }[]>([]);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    donor_name: '',
    phone: '',
    email: '',
    is_public: true,
    amount: 0 // Nuevo campo para el monto
  });

  useEffect(() => {
    // Fetch QR image from Firestore
    const fetchQrImage = async () => {
      try {
        // Obtener el documento único "current" de la colección "qr-codes"
        const qrDoc = await firebase.getDocument("qr-codes", "current");
        if (qrDoc && qrDoc.url) {
          setQrImage(qrDoc.url as string);
        } else {
          console.error('No se encontró el QR en la colección qr-codes');
          setQrImage(null);
        }
      } catch (error) {
        console.error('Error fetching QR image:', error);
        setQrImage(null);
      }
    };

    // Fetch public donations from Supabase
    const fetchDonations = async () => {
      try {
        const { data, error } = await supabase
          .from("donations")
          .select("id, donor_name, donor_email, is_public, created_at, amount") // Incluir el campo amount
          .order("created_at", { ascending: false });

        if (error) {
          console.error("Error al obtener donaciones:", error);
        } else {
          setDonations(data || []);
        }
      } catch (err) {
        console.error("Error inesperado:", err);
      }
    };

    fetchQrImage();
    fetchDonations();
  }, []);

  const handleSubmitDonation = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const { error } = await supabase
        .from('donations')
        .insert([
          {
            donor_name: formData.donor_name,
            donor_email: formData.email,
            donor_phone: formData.phone,
            is_public: formData.is_public,
            amount: formData.amount, // Incluir el campo amount
            created_at: new Date().toISOString()
          }
        ])
        .select();

      if (error) {
        console.error('Error al guardar la donación:', error);
        alert('Error al registrar la donación. Inténtalo de nuevo.');
      } else {
        alert('¡Gracias por tu donación! Se ha registrado correctamente.');
        setFormData({
          donor_name: '',
          phone: '',
          email: '',
          is_public: true,
          amount: 0 // Resetear el campo amount
        });
        setShowForm(false);
        // Refrescar las donaciones
        const updatedDonations = await supabase
          .from('donations')
          .select('*')
          .eq('is_public', true)
          .order('created_at', { ascending: false });

        if (updatedDonations.data) {
          setDonations(updatedDonations.data);
        }
      }
    } catch (error) {
      console.error('Error inesperado:', error);
      alert('Error inesperado. Inténtalo de nuevo.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Navbar hideDonateButton={true} />
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white py-16">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative container mx-auto text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            💙 Albergue Solidario 💙
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Cada donación es una esperanza, cada gesto es amor en acción
          </p>
        </div>
      </div>

      <div className="container mx-auto py-12 px-4">
        {/* QR Section with Spectacular Design */}
        <div className="text-center mb-16">
          <div className="inline-block bg-white rounded-3xl shadow-2xl p-8 border-4 border-gradient-to-r from-blue-400 to-purple-400">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
              🎯 QR PARA DONACIÓN 🎯
            </h2>
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-6 rounded-2xl shadow-inner">
              {qrImage ? (
                <img 
                  src={qrImage} 
                  alt="QR Code para Donaciones" 
                  className="w-64 h-64 mx-auto rounded-xl shadow-lg border-4 border-white" 
                />
              ) : (
                <div className="w-64 h-64 mx-auto bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl flex items-center justify-center shadow-lg border-4 border-white">
                  <div className="text-center">
                    <div className="text-4xl mb-2">📱</div>
                    <span className="text-gray-600 font-semibold">QR no disponible</span>
                  </div>
                </div>
              )}
            </div>
            <p className="text-lg text-gray-600 mt-4 font-medium">
              Escanea el código QR para realizar tu donación de forma segura
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center mb-12">
          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-full text-xl shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              💝 Registrar Mi Donación 💝
            </button>
          ) : (
            <button
              onClick={() => setShowForm(false)}
              className="bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              ❌ Cerrar Formulario
            </button>
          )}
        </div>

        {/* Donation Form */}
        {showForm && (
          <div className="max-w-2xl mx-auto mb-16">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border-t-4 border-gradient-to-r from-green-400 to-emerald-400">
              <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">
                🌟 Formulario de Donación 🌟
              </h3>
              <form onSubmit={handleSubmitDonation} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      👤 Nombre Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.donor_name}
                      onChange={(e) => setFormData({...formData, donor_name: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                      placeholder="Ingresa tu nombre completo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      💵 Monto de la Donación *
                    </label>
                    <input
                      type="number"
                      required
                      value={formData.amount}
                      onChange={(e) => setFormData({...formData, amount: parseFloat(e.target.value)})}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
                      placeholder="Ingresa el monto de tu donación"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      📞 Teléfono
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300"
                      placeholder="Número de teléfono"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      📧 Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300"
                      placeholder="correo@ejemplo.com"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="is_public"
                    checked={formData.is_public}
                    onChange={(e) => setFormData({...formData, is_public: e.target.checked})}
                    className="w-5 h-5 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="is_public" className="text-sm font-medium text-gray-700">
                    🌍 Mostrar mi donación públicamente
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl text-lg shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  🎉 Registrar Donación 🎉
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Botón de volver */}
        <div className="text-center mt-8">
          <a
            href="/"
            className="bg-gradient-to-r from-gray-500 to-gray-700 hover:from-gray-600 hover:to-gray-800 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 shadow-lg transform hover:scale-105"
          >
            Volver al Inicio
          </a>
        </div>

        {/* Muro de Donaciones Públicas */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
              🏆 Muro de Donaciones Públicas 🏆
            </h2>
            {donations.length > 0 ? (
              <div className="max-h-96 overflow-y-auto grid gap-4">
                {donations.map((donation) => (
                  <div
                    key={donation.id}
                    className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl shadow-md border-l-4 border-gradient-to-b from-blue-400 to-purple-400 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">
                          ❤️ {donation.donor_name || 'Donante Anónimo'}
                        </h3>
                        <p className="text-lg text-gray-600 font-medium">
                          💵 Monto: {donation.amount.toFixed(2)} Bs.
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">
                          {new Date(donation.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🤝</div>
                <p className="text-xl text-gray-600 font-medium">
                  Sé el primero en aparecer en nuestro muro de donaciones
                </p>
                <p className="text-gray-500 mt-2">
                  Tu generosidad inspira a otros a seguir tu ejemplo
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Call to Action Footer */}
        <div className="text-center mt-16 py-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl text-white shadow-2xl">
          <h3 className="text-3xl font-bold mb-4">
             Juntos Construimos Esperanza 
          </h3>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Cada donación, por pequeña que sea, hace una gran diferencia en la vida de quienes más lo necesitan.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DonationsDashboard;
