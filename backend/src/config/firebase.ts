import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { readFileSync } from "node:fs";

function loadServiceAccount() {
  // Render (və ya .env): FIREBASE_SERVICE_ACCOUNT dəyişəni
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    sa.private_key = sa.private_key.replace(/\\n/g, "\n");
    return sa;
  }
  // Lokalda: serviceAccountKey.json faylı
  return JSON.parse(
    readFileSync(new URL("./serviceAccountKey.json", import.meta.url), "utf-8")
  );
}

if (getApps().length === 0) {
  initializeApp({
    credential: cert(loadServiceAccount()),
  });
}

export const db = getFirestore();