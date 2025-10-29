# Saffar Taxi Platform

Plateforme de réservation de taxis basée sur des tickets prépayés couvrant trois interfaces : application mobile (clients & chauffeurs), API Node.js/Socket.IO et tableau de bord web admin.

## Périmètre Phase 1

- Initialisation du monorepo avec les squelettes Flutter (MVVM + Riverpod) et Node.js (Express + Socket.IO).
- Définition des dépendances clés prévues pour les phases suivantes (Riverpod, GoRouter, Sequelize…).
- Normalisation outillage (ESLint côté Node, lints Flutter 3.x).
- Documentation d’architecture et des vérifications d’environnement à exécuter (`flutter doctor`, `node --version`, `psql --version`).

## Arborescence

```
.
├── backend/                 # API REST + Socket.IO (Node.js/Express)
│   ├── src/
│   │   ├── app.js           # Configuration Express (middlewares, routes)
│   │   ├── server.js        # Point d’entrée HTTP + Socket.IO
│   │   ├── sockets.js       # Événements temps réel (rooms ride:{id})
│   │   └── config/          # Chargement variables d’environnement
│   └── package.json         # Scripts npm (dev, lint, test placeholder)
├── lib/                     # Application Flutter (MVVM + Riverpod)
│   └── src/
│       ├── app/             # TaxiApp + router déclaratif (GoRouter)
│       └── features/home/   # Exemple View/ViewModel (statut chauffeur)
├── test/                    # Tests Flutter (widget + état Riverpod)
└── README.md
```

## Architecture cible

```mermaid
flowchart LR
    subgraph Mobile[Flutter Apps]
        ClientApp
        DriverApp
    end
    subgraph Backend[Node.js / Express]
        API[(REST API)]
        SocketIO[(Socket.IO)]
        Auth[(JWT + Refresh)]
    end
    subgraph Database[(PostgreSQL)]
        Users[(users)]
        Drivers[(drivers)]
        Rides[(rides)]
        Tickets[(tickets)]
        Ratings[(ratings)]
        Notifications[(notifications)]
    end
    subgraph Admin[Dashboard Web (React/Vue + Tailwind)]
        AdminUI
    end

    ClientApp -- HTTPS --> API
    DriverApp -- HTTPS --> API
    AdminUI -- HTTPS --> API

    DriverApp <-- WebSocket --> SocketIO
    ClientApp <-- WebSocket --> SocketIO

    API --> Auth
    API --> Database
    SocketIO --> Database

    Users & Drivers & Rides & Tickets & Ratings & Notifications
```

## Pré-requis & vérifications

Avant d’exécuter les projets, installer et valider :

```bash
flutter doctor
node --version
psql --version
```

> ℹ️ Sur l’environnement CI fourni, Flutter/Dart n’est pas préinstallé : lancez ces commandes en local pour confirmer la configuration.

## Lancement des projets

### Application Flutter

```bash
# Installation des dépendances (nécessite Flutter 3.x)
flutter pub get

# Lancer les tests widgets
flutter test

# Démarrer l’app en mode développement
dart run flutter run
```

### API Node.js / Socket.IO

```bash
cd backend
npm install
cp .env.example .env   # Renseigner les secrets
npm run dev            # Serveur Express + Socket.IO (nodemon)
```

L’API expose :

- `GET /health` : état HTTP simple.
- `GET /api/status` : route contrôleur MVC (placeholder) — point d’extension pour les prochains modules.

## Étapes suivantes

1. **Phase 2** : Modélisation Sequelize (tables décrites dans le cahier des charges), endpoints REST sécurisés (JWT + rôles), tests Jest + OpenAPI.
2. **Phase 3** : MVP client avec navigation déclarative, carte OSM (flutter_map), providers Riverpod (REST + Socket.IO).
3. **Phase 4** : App chauffeur (tickets prépayés, paiements E-Dinar/Stripe, background tracking, notifications FCM).
4. **Phase 5** : Dashboard admin (CRUD utilisateurs, validation documents, analytics Tailwind + ApexCharts).
5. **Phase 6** : Tests de charge, packaging Docker/CI, guides de déploiement et exploitation.

## Convention de code

- **Flutter** : MVVM avec `StateNotifier`/Riverpod, routes GoRouter, `lib/src` organisée par features.
- **Backend** : MVC (controllers/routes/services/models), import ES modules, lint StandardJS.
- **Qualité** : lints obligatoires, tests unitaires/integ dès Phase 2, couverture ≥ 80 % backend critique.

---

Toute contribution future doit conserver la séparation des rôles (client / chauffeur / admin) et le modèle par tickets prépayés décrit dans le cahier des charges initial.
