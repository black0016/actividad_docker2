const functions = require("firebase-functions");
const admin = require("firebase-admin");
const cors = require("cors")({ origin: true }); 

admin.initializeApp();
const db = admin.firestore();

exports.obtenerModelos = functions.https.onRequest((request, response) => {
    // Envolvemos la respuesta en cors
    cors(request, response, async () => {
        try {
            const snapshot = await db.collection("modelos_ia").get();
            const modelos = [];
            
            snapshot.forEach((doc) => {
                modelos.push({
                    id: doc.id,
                    ...doc.data()
                });
            });

            // Status 200 y enviamos los datos
            response.status(200).json(modelos);
        } catch (error) {
            console.error("Error:", error);
            response.status(500).send("Error interno");
        }
    });
});