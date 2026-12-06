import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

export default ({ environment: { FIREBASE_DATABASE_URL } }) =>
  getDatabase(initializeApp({ databaseURL: FIREBASE_DATABASE_URL }));
