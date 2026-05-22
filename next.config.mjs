/** @type {import('next').NextConfig} */
const nextConfig = {};

export default nextConfig;
npm i -g vercel
vercel login
vercel linkVERCEL_TOKEN
VERCEL_ORG_ID
VERCEL_PROJECT_IDvercel env pull.github/workflows/vercel-deploy.ymlname: Vercel Auto Deploy - Nisaraistudio

on:
  push:
    branches:
      - main
  pull_request:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install Dependencies
        run: npm ci

      - name: Run Lint
        run: npm run lint

      - name: Build Project
        run: npm run build

      - name: Install Vercel CLI
        run: npm install -g vercel@latest

      - name: Pull Vercel Environment Info
        run: vercel pull --yes --environment=production --token=${{ secrets.VERCEL_TOKEN }}

      - name: Build for Vercel
        run: vercel build --prod --token=${{ secrets.VERCEL_TOKEN }}

      - name: Deploy to Vercel (Production)
        run: vercel deploy --prebuilt --prod --token=${{ secrets.VERCEL_TOKEN }}{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "lint": "next lint",
    "prebuild": "node scripts/guard.js"
  }
}export default function guard() {
  if (!process.env.NODE_ENV) {
    throw new Error("ENV not defined");
  }
  console.log("Build safety check passed");
}
GitHub Push → GitHub Actions Runner
   ↓
Install → Lint → Build
   ↓
Vercel CLI Auth (token-based)
   ↓
Prebuilt Next.js output
   ↓
Vercel Production Deployment
   ↓
Live URL updated instantlyvercel rollback
guard();[ Next.js (Vercel) ]
        |
        |-- UI + SSR + Edge Routes
        |-- /api (light serverless logic)
        |
        +-----------------------------+
                                      |
                                      v
                         [ Firebase Backend Layer ]
              ------------------------------------------------
              | Firestore (DB)                              |
              | Firebase Auth (Identity)                    |
              | Cloud Functions (Heavy backend logic)       |
              | Storage (media/files)                       |
              ------------------------------------------------/nisaraistudio
 ├── apps/web (Next.js on Vercel)
 │    ├── app/
 │    ├── pages/api (light endpoints only)
 │    ├── lib/firebaseClient.ts
 │    └── next.config.js
 │
 ├── firebase/
 │    ├── functions/
 │    │    ├── src/index.ts
 │    │    ├── services/
 │    │    └── utils/
 │    ├── firestore.rules
 │    ├── storage.rules
 │    └── firebase.json
 │
 ├── .github/workflows/
 │    └── deploy.ymlimport * as admin from "firebase-admin";

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
  });
}

export const db = admin.firestore();
export const auth = admin.auth();
export const storage = admin.storage();import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET!,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);import * as functions from "firebase-functions";
import { db } from "./config";

export const createUserProfile = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError("unauthenticated", "No auth");

  const uid = context.auth.uid;

  await db.collection("users").doc(uid).set({
    createdAt: Date.now(),
    ...data,
  });

  return { success: true };
});{
  "functions": {
    "source": "functions",
    "runtime": "nodejs20"
  },
  "firestore": {
    "rules": "firestore.rules"
  },
  "storage": {
    "rules": "storage.rules"
  }
}{
  "framework": "nextjs",
  "rewrites": [
    {
      "source": "/api/firebase/:path*",
      "destination": "https://us-central1-YOUR_PROJECT.cloudfunctions.net/:path*"
    }
  ]
}NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=name: Deploy Full Stack

on:
  push:
    branches: [ "main" ]

jobs:
  deploy-vercel:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Install Vercel CLI
        run: npm i -g vercel

      - name: Deploy Frontend
        run: vercel --prod --token=${{ secrets.VERCEL_TOKEN }}

  deploy-firebase:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Install Firebase CLI
        run: npm install -g firebase-tools

      - name: Deploy Functions
        run: firebase deploy --only functions --token ${{ secrets.FIREBASE_TOKEN }}
NEXT_PUBLIC_FIREBASE_PROJECT_ID=firebase functions:delete FUNCTION_NAME
firebase deploy --only functionsgit tag v1.0.0
git push --tagsrevert git tag → redeploy pipelineallow read, write: if false;allow read, write: if false;if (!context.auth) throw error;Frontend (Vercel)
   ↓
Next.js SSR / API routes
   ↓
Firebase Auth check
   ↓
Firebase Functions (business logic)
   ↓
Firestore / Storageimport { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);npm install firebase firebase-adminimport { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);import admin from "firebase-admin";

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
  });
}

export const adminDB = admin.firestore();
export const adminAuth = admin.auth();NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=

FIREBASE_SERVICE_ACCOUNT=name: Nisaraistudio Production Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Lint check
        run: npm run lint

      - name: Build Next.js
        run: npm run build

      - name: Install Vercel CLI
        run: npm i -g vercel@latest

      - name: Pull Vercel config
        run: vercel pull --yes --environment=production --token=${{ secrets.VERCEL_TOKEN }}

      - name: Deploy frontend (prebuilt)
        run: vercel deploy --prebuilt --prod --token=${{ secrets.VERCEL_TOKEN }}name: Firebase Backend Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install Firebase Tools
        run: npm install -g firebase-tools

      - name: Deploy Functions + Rules
        run: firebase deploy --only functions,firestore:rules,storage --token ${{ secrets.FIREBASE_TOKEN }}firebase functions:log
firebase deploy --only functions --version=<previous>