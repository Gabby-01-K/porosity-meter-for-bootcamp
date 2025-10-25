"use client";

export { initializeApp, deleteApp } from "firebase/app";
export type { FirebaseApp } from "firebase/app";

export {
  getDatabase,
  ref,
  onValue,
  off,
  set,
  remove,
  update,
  get,
} from "firebase/database";
export type { Database } from "firebase/database";
