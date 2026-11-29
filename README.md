# CAWAAN MG — Boutique en ligne

Boutique React/Vite responsive pour CAWAAN à Ngaye Mékhé.

## Démarrer
```bash
npm install
npm run dev
```

## Fonctionnalités
- Catalogue de démonstration : chaussures, sacs, ceintures, petite maroquinerie
- Recherche et filtres
- Commande WhatsApp vers +221 77 518 11 99
- Connexion d'administration et gestion des articles prévue via Firebase Authentication, Firestore et Storage

## Configuration Firebase
Créer un projet sur https://console.firebase.google.com/, activer Email/Password, Firestore et Storage, puis remplacer les valeurs A_REMPLACER dans src/firebase.js.
Créer le compte administrateur dans Firebase Authentication.

Règles Firestore de départ (lecture publique, écriture pour comptes authentifiés) :
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{productId} {
      allow read: if true;
      allow create, update, delete: if request.auth != null;
    }
  }
}
```
Pour la production, restreindre les écritures au seul compte administrateur.

## Déploiement Vercel
Importer le dépôt GitHub, build command `npm run build`, output directory `dist`.

Les images, noms, descriptions et prix du catalogue initial sont des exemples et doivent être remplacés avant la vente.