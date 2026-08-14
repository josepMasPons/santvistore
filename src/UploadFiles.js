import fs from 'fs'; 

const fs = require('fs');
const path = require('path');
const admin = require('firebase-admin');

// Inicialitzar Firebase Admin SDK
const serviceAccount = require('../santviStore-firebase-adminsdk-q84j3-080a103bea.json'); 
// Ruta al teu fitxer de clau JSON
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    storageBucket: 'santviStore.appspot.com' // Substitueix amb el teu Firebase Storage bucket
});

const bucket = admin.storage().bucket();

// Funció per carregar arxius

async function uploadFile(localPath, remotePath) {
    console.log(`Carregant: ${localPath} a ${remotePath}`);

    const options = {
        destination: remotePath,
        metadata: {
            contentType: getContentType(localPath), // Tipus MIME
            metadata: {
                firebaseStorageDownloadTokens: generateUUID() // Token per accés públic (opcional)
            }
        }
    };

    try {
        await bucket.upload(localPath, options);
        console.log(`Arxiu carregat correctament: ${remotePath}`);
    } catch (error) {
        console.error(`Error carregant el fitxer ${localPath}:`, error.message);
    }
}

// Funció per generar un UUID (opcional per accés públic)
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}

// Funció per detectar el tipus MIME segons l'extensió
function getContentType(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    switch (ext) {
        case '.jpg': case '.jpeg': return 'image/jpeg';
        case '.png': return 'image/png';
        case '.pdf': return 'application/pdf';
        case '.txt': return 'text/plain';
        default: return 'application/octet-stream'; // Tipus genèric per fitxers desconeguts
    }
}
// Funció per recórrer els directoris i fitxers locals
async function uploadDirectory(localDir, remoteDir) {
    // Obtenir tots els fitxers i directoris del directori local
    const files = fs.readdirSync(localDir);

    for (const file of files) {
        const localPath = path.join(localDir, file);
        const remotePath = path.join(remoteDir, file).replace(/\\/g, '/');  // Assegura't que utilitzem el separador `/` per Firebase

        if (fs.lstatSync(localPath).isDirectory()) {
            // Si és un directori, cridar recursivament a uploadDirectory
            await uploadDirectory(localPath, remotePath);
        } else {
            // Si és un fitxer, carregar-lo a Firebase Storage
            await uploadFile(localPath, remotePath);
        }
    }
}
// Funció principal per iniciar el procés de càrrega
async function uploadFiles() {
    console.log("Iniciant la càrrega...");

    // Ruta del directori local per carregar a Firebase Storage
    const localFolder = 'C:/Users/jmas2/escriptori_adicional/proves/storage'; // Canvia aquesta ruta per la teva
    const remoteFolder = 'VarisUp'; // Nom de la carpeta remota on es carregaran els arxius

    // Començar a carregar el directori
    await uploadDirectory(localFolder, remoteFolder);
}

// Iniciar la càrrega
uploadFiles().catch(console.error);
