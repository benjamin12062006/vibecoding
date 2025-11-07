import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import firebase from "../firebase/firebase";
import { useNavigate } from "react-router-dom";

const UpdateQRPage: React.FC = () => {
  const [qrImage, setQrImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCurrentQR = async () => {
      try {
        // Obtener el documento único "current" de la colección "qr-codes"
        const qrDoc = await firebase.getDocument("qr-codes", "current");
        if (qrDoc && qrDoc.url) {
          setQrImage(qrDoc.url as string);
        } else {
          console.error("No se encontró el QR en la colección qr-codes");
          setQrImage(null);
        }
      } catch (error) {
        console.error("Error al obtener el QR desde Firestore:", error);
        setQrImage(null);
      }
    };

    fetchCurrentQR();
  }, []);

  const handleUploadQR = async () => {
    if (selectedFile) {
      try {
        // Subir la imagen siempre al mismo lugar (sobrescribiendo la anterior)
        const downloadURL = await firebase.uploadImage(selectedFile, `qr-codes/current-qr.png`);
        console.log("Imagen subida correctamente:", downloadURL);
        
        // Actualizar el documento específico en la colección qr-codes
        await firebase.saveDocument("qr-codes", "current", {
          url: downloadURL,
          fileName: "current-qr.png",
          uploadedBy: "admin"
        });
        
        console.log("URL guardada en Firestore:", downloadURL);
        setQrImage(downloadURL);
        setSelectedFile(null); // Limpiar la selección después de subir
        alert("QR actualizado correctamente");
      } catch (error) {
        console.error("Error al subir el QR o guardar en Firestore:", error);
        alert("Hubo un error al subir el QR");
      }
    } else {
      alert("Por favor selecciona un archivo primero");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar hideDonateButton={true} />
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-blue-800 mb-6">Actualizar Código QR</h1>
        <div className="bg-white shadow-md rounded-lg p-6 max-w-md mx-auto">
          <h2 className="text-xl font-semibold text-blue-600 mb-4">Subir Nuevo QR</h2>
          {qrImage ? (
            <img src={qrImage} alt="QR Code" className="w-48 h-48 object-contain mb-4" />
          ) : (
            <div className="w-48 h-48 bg-gray-200 flex items-center justify-center mb-4">
              <span className="text-gray-500">QR no disponible</span>
            </div>
          )}
          <input
            id="uploadQRInput"
            type="file"
            accept="image/*"
            onChange={(event) => setSelectedFile(event.target.files?.[0] || null)}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border file:border-gray-300 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
          />
          {selectedFile && (
            <div className="mt-2 p-2 bg-blue-50 rounded border border-blue-200">
              <p className="text-sm text-blue-700">
                Archivo seleccionado: <strong>{selectedFile.name}</strong>
              </p>
              <p className="text-xs text-blue-600">
                Tamaño: {(selectedFile.size / 1024).toFixed(2)} KB
              </p>
            </div>
          )}
          <button
            onClick={handleUploadQR}
            disabled={!selectedFile}
            className={`mt-4 mr-6 py-2 px-4 rounded transition ${
              selectedFile 
                ? 'bg-blue-600 text-white hover:bg-blue-700' 
                : 'bg-gray-400 text-gray-200 cursor-not-allowed'
            }`}
          >
            {selectedFile ? 'Subir QR' : 'Selecciona un archivo'}
          </button>
          <button
            onClick={() => navigate("/admin")}
            className="mt-4 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
          >
            Regresar al Panel
          </button>
        </div>
      </main>
      <footer className="mt-10 text-gray-400 text-base text-center bg-blue-800 py-4 text-white">&copy; {new Date().getFullYear()} Albergue Solidario. Todos los derechos reservados.</footer>
    </div>
  );
};

export default UpdateQRPage;
