import React from "react";

const LandingPage: React.FC = () => (
  <div className="min-h-screen">
    {/* Hero Section */}
    <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-green-600 text-white">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Juntos Cambiamos Vidas
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Una plataforma segura y transparente para conectar corazones generosos
            con quienes más lo necesitan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/donante"
              className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 shadow-lg transform hover:scale-105"
            >
              💝 Hacer una Donación
            </a>
            <a
              href="/admin/login"
              className="border-white text-white hover:bg-white hover:text-blue-600 font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 shadow-lg transform hover:scale-105"
            >
              🔒 Acceso Administrativo
            </a>
          </div>
        </div>
      </div>
    </div>

    {/* Features Section */}
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ¿Por qué elegirnos?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ofrecemos una plataforma moderna, segura y transparente para
            gestionar donaciones de manera eficiente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center hover:shadow-lg transition-shadow duration-300">
            <div className="mx-auto h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <span className="text-blue-600 text-4xl">🔒</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Seguridad Garantizada
            </h3>
            <p className="text-gray-600">
              Utilizamos tecnología de punta para proteger tus datos y
              transacciones con los más altos estándares de seguridad.
            </p>
          </div>

          <div className="text-center hover:shadow-lg transition-shadow duration-300">
            <div className="mx-auto h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <span className="text-green-600 text-4xl">💚</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Transparencia Total
            </h3>
            <p className="text-gray-600">
              Cada donación es rastreada y reportada de manera transparente.
              Siempre sabrás cómo se utiliza tu contribución.
            </p>
          </div>

          <div className="text-center hover:shadow-lg transition-shadow duration-300">
            <div className="mx-auto h-16 w-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
              <span className="text-orange-600 text-4xl">🌟</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Impacto Real
            </h3>
            <p className="text-gray-600">
              Tu donación se convierte en acción directa. Conoce a las
              personas y comunidades que ayudas con tu generosidad.
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* CTA Section */}
    <div className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          ¿Listo para hacer la diferencia?
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Únete a nuestra comunidad de donantes y administradores comprometidos
          con el cambio social.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="p-8 hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Para Donantes
            </h3>
            <p className="text-gray-600 mb-6">
              Regístrate y comienza a hacer donaciones de manera segura y
              transparente.
            </p>
            <a
              href="/donante"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 shadow-lg transform hover:scale-105"
            >
              Hacer una Donación
            </a>
          </div>

          <div className="p-8 hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Para Administradores
            </h3>
            <p className="text-gray-600 mb-6">
              Accede al panel administrativo para gestionar donaciones y reportes.
            </p>
            <a
              href="/login/admin"
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 shadow-lg transform hover:scale-105"
            >
              Acceso Administrativo
            </a>
          </div>
        </div>
      </div>
    </div>

    {/* Footer */}
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gray-400">
          © 2025 Plataforma de Donaciones. Desarrollado con ❤️ para hacer el
          bien.
        </p>
      </div>
    </footer>
  </div>
);

export default LandingPage;
