import { initializeApp } from "firebase/app";
import { getFirestore, Firestore, collection, addDoc, doc, setDoc, getDoc } from 'firebase/firestore';
import { firebaseConfig } from './config';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getDatabase } from "firebase/database";

class FIREBASE {
    db: Firestore;
    storage;
    database;

    constructor() {
        if (!firebaseConfig) {
            throw new Error("Firebase configuration is not provided");
        }
        const app = initializeApp(firebaseConfig);
        this.db = getFirestore(app);
        this.storage = getStorage(app);
        this.database = getDatabase(app); // Inicializar Firebase Database
    }

    // Método para subir imágenes al almacenamiento
    async uploadImage(file: File, path: string): Promise<string> {
        try {
            const storageRef = ref(this.storage, path); // Crea una referencia en el storage
            const snapshot = await uploadBytes(storageRef, file); // Sube el archivo
            const downloadURL = await getDownloadURL(snapshot.ref); // Obtiene la URL de descarga
            console.log(`Imagen subida correctamente: ${downloadURL}`);
            return downloadURL;
        } catch (error) {
            console.error("Error al subir la imagen:", error);
            throw error;
        }
    }

    // Método para guardar documentos en colecciones de Firestore
    async saveToCollection(collectionName: string, data: Record<string, unknown>): Promise<string> {
        try {
            const docRef = await addDoc(collection(this.db, collectionName), {
                ...data,
                createdAt: new Date().toISOString()
            });
            console.log(`Documento guardado en la colección '${collectionName}' con ID:`, docRef.id);
            return docRef.id;
        } catch (error) {
            console.error("Error al guardar en la colección:", error);
            throw error;
        }
    }

    // Método para guardar o actualizar un documento específico en Firestore
    async saveDocument(collectionName: string, documentId: string, data: Record<string, unknown>): Promise<void> {
        try {
            const docRef = doc(this.db, collectionName, documentId);
            await setDoc(docRef, {
                ...data,
                updatedAt: new Date().toISOString()
            }, { merge: true });
            console.log(`Documento '${documentId}' guardado/actualizado en la colección '${collectionName}'`);
        } catch (error) {
            console.error("Error al guardar el documento:", error);
            throw error;
        }
    }

    // Método para obtener un documento específico de Firestore
    async getDocument(collectionName: string, documentId: string): Promise<Record<string, unknown> | null> {
        try {
            const docRef = doc(this.db, collectionName, documentId);
            const docSnap = await getDoc(docRef);
            
            if (docSnap.exists()) {
                return { id: docSnap.id, ...docSnap.data() };
            } else {
                console.log("No se encontró el documento");
                return null;
            }
        } catch (error) {
            console.error("Error al obtener el documento:", error);
            throw error;
        }
    }
}

const firebase = new FIREBASE();
export default firebase;

