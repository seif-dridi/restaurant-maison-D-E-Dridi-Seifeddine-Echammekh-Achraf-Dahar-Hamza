# Maison D&E - Restaurant Management System

Une application web full-stack moderne pour la gestion complète d'un restaurant.

---

## Table des matières

- [Installation]
- [Technologies]
- [Fonctionnalités]
- [Architecture]


---

## Installation

### Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **PHP** >= 8.x
- **Node.js** et **npm**
- **Composer**
- **MySQL**
- **Git**
- **XAMPP** ou **Laragon** 

### Installation Complète

#### 1️⃣ Cloner le projet

dans le cmd: 

     git clone <URL_DU_PROJET>
    cd maison-D&E


#### 2️⃣ Installation Backend (Laravel)

dans le cmd: 

     cd backend

# Installer les dépendances PHP
    composer install

# Générer la clé Laravel
php artisan key:generate

# Configurer la base de données dans le fichier .env existant :
     DB_CONNECTION=mysql
     DB_HOST=127.0.0.1
     DB_PORT=3306
     DB_DATABASE=restaurant
     DB_USERNAME=root
     DB_PASSWORD=

# Configuration Mailtrap pour l'envoi d'emails :
Ajoutez ou modifiez les variables suivantes dans le fichier .env :
   MAIL_MAILER=smtp
   MAIL_HOST=sandbox.smtp.mailtrap.io
   MAIL_PORT=2525
   MAIL_USERNAME=<ca existe dans mailtrap>
   MAIL_PASSWORD=<ca existe dans mailtrap>

# Obtenir vos identifiants Mailtrap :
Créez un compte sur Mailtrap.io
Allez dans Sandboxes → My Sandbox
Sélectionnez Laravel
Copiez les variables MAIL_HOST, MAIL_USERNAME et MAIL_PASSWORD



# Créer la base de données et lancer les migrations 

```bash
# Via phpMyAdmin : créer une base nommée "restaurant"

# Lancer les migrations
php artisan migrate

# Créer le lien de stockage
php artisan storage:link

# Installer Laravel Sanctum
composer require laravel/sanctum
php artisan vendor:publish--provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
```

# Démarrer le serveur Laravel 

```bash
php artisan serve
```

Backend accessible sur : `http://127.0.0.1:8000`

---

#### 3️⃣ Installation Frontend (React)
dans le cmd: 

   cd frontend

# Installer les dépendances
   npm install

# Démarrer le serveur de développement 
dans le cmd:
   npm run dev

Frontend accessible sur : `http://localhost:5173`

---

### Packages Frontend Utilisés( Package:Description )

 `react-router-dom`:Routage côté client 
 `bootstrap` : Framework CSS 
 `react-toastify` : Notifications 
 `sweetalert2` : Alertes personnalisées 
 `react-icons` : Icônes 
 `swiper` : Carrousel d'images 
  `aos` : Animations au scroll 

---

## Technologies Utilisées

### Frontend

React JS 18+
├── Vite (Build tool)
├── React Router DOM (Routage)
├── Fetch API (HTTP Client - natif)
├── Bootstrap (UI Framework)
├── CSS (Styling)
├── React Toastify (Notifications)
├── Swiper (Carrousel)
├── AOS (Animations)
└── React Icons (Icônes)


### Backend

Laravel 10+
├── Laravel Sanctum (Authentification JWT)
├── PHP 8.x (Langage)
├── MySQL (Base de données)
├── Eloquent ORM (ORM)
└── API REST


### Infrastructure

- **Base de données** : MySQL
- **Versioning** : Git
- **Package Manager Frontend** : npm
- **Package Manager Backend** : Composer



## Fonctionnalités

### Partie Client (Utilisateur)

- **Accueil** - Page d'accueil présentant le restaurant
- **Menus** - Consultation des plats avec catégories et Voir les descriptions, prix et images
- **Réservation** - Réserver une table (date, heure, nombre de personnes)
- **Contact** - Formulaire de contact pour envoyer des messages
- **Authentification** - Inscription et connexion
- **Profil** - Modifier les informations personnelles

### Partie Admin (Administrateur)

- **Dashboard** - Vue d'ensemble avec statistiques
- **CRUD Menus** - Ajouter, modifier, supprimer des plats
  - Gérer les images
  - Définir les prix
  - Ajouter des descriptions
- **CRUD Réservations** - Gérer les réservations
  - Accepter/refuser les demandes
  - Supprimer les réservations
- **CRUD Messages** - Gérer les messages clients
  - Lire et supprimer les messages


## Architecture

### Structure du Projet

```
maison-D&E/
│
├── frontend/                    # Application React
│   ├── src/
│   │   ├── assets/              # CSS 
│   │   │   ├── css/
|   |   |       ├── style.css/
│   │   │       ├── about.css/
│   │   │       └── preloader.css/
│   │   │
│   │   ├── components/ 
|   |   |      └── backend         
│   │   │      |   ├── admin
|   |   |      |   |   ├── menu                 # composants pour gerer le menu
│   │   │      |   |   ├── messages             # Composants pour gerer les messages
│   │   │      |   |   └── reservation          # Composants pour gerer les reservations
|   |   |      |   |   └── adminlogin.jsx
|   |   |      |   |   └── dashboardadmin.jsx
│   │   │      |   ├── client
|   |   |      |   |   ├── changementmotdepasse.jsx         
│   │   │      |   |   ├── login.jsx   
│   │   │      |   |   └── messages.jsx  
|   |   |      |   |   └── profile.jsx
|   |   |      |   |   └── register.jsx
|   |   |      |   |   └── reservationclient.jsx
│   │   │      |   ├── context
|   |   |      |   |   └── auth.jsx
│   │   │      |   └── http.jsx
│   │   │      └── common       
│   │   │      |   ├── backtotop.jsx
|   |   |      |   ├── footer.jsx       
│   │   │      |   ├── header.jsx    
│   │   │      |   └── preloader.jsx 
|   |   |      |   └── requireauthadmin.jsx
|   |   |      |   └── requireauthuser.jsx
|   |   |      |   └── ...
│   │   │      ├── frontend
|   |   |          ├── about.jsx         
│   │   │          ├── home.jsx   
│   │   │          └── booking.jsx  
|   |   |          └── contact.jsx
|   |   |          └── menu.jsx
|   |   |          └── services.jsx
│   │   │          └── team.jsx
|   |   |          └── testimonial.jsx
│   │   │
│   │   ├── App.jsx              # Composant principal
│   │   ├── main.jsx             # Point d'entrée React
│   │            
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/                     # API Laravel
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   ├── admin/               # Controllers Admin
│   │   │   │   │   ├── AdminAuthController.php
│   │   │   │   │   ├── AdminDashboardController.php
│   │   │   │   │   ├── AdminReservationController.php
│   │   │   │   │   ├── MenuController.php
│   │   │   │   │   └── TempImageController.php
│   │   │   │   │
│   │   │   │   ├── Client/              # Controllers Client
│   │   │   │   │   ├── ChangePasswordController.php
│   │   │   │   │   ├── ClientProfileController.php
│   │   │   │   │   └── ReservationController.php
│   │   │   │   │
│   │   │   │   ├── contact/             # Controllers Contact
│   │   │   │   │   ├── ContactController.php
│   │   │   │   │   └── replyController.php
│   │   │   │   │
│   │   │   │   ├── front/               # Controllers Frontend
│   │   │   │   │   └── FrontMenuController.php
│   │   │   │   │
│   │   │   │   ├── Controller.php       # Controller de base
│   │   │   │   └── UserAuthController.php
│   │   │   │
│   │   │   └── Middleware/
│   │   │
│   │   ├── Mail/                        # Classes Mail
│   │   │   ├── ContactEmail.php
│   │   │   └── ReplyMail.php
│   │   │
│   │   ├── Models/                      # Eloquent Models
│   │   │   ├── Menu.php
│   │   │   ├── Message.php
│   │   │   ├── Reservation.php
│   │   │   ├── TempImage.php
│   │   │   └── User.php
│   │   │
│   │   ├── Providers/
│   │   │   └── AppServiceProvider.php
│   │   │
│   │   └── ...
│   │
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   │   ├── migrations/
│   │   ├── seeders/
│   │   └── factories/
│   │
│   ├── routes/
│   │   ├── api.php                      # Routes API
│   │   └── web.php
│   │
│   ├── resources/                       # Ressources publiques
│   │   ├── css/                         # Styles CSS
│   │   ├── js/                          # JavaScript
│   │   └── views/
│   │       └── email/                   # Templates Email (Blade)
│   │           ├── contact.blade.php    # Email de confirmation contact
│   │           ├── reply.blade.php      # Email de réponse
│   │           └── welcome.blade.php    # Email de bienvenue
│   │
│   ├── public/                          # Fichiers publics accessibles
│   │   ├── uploads/                     # Dossier pour les uploads images
│   │   ├── index.php                    # Point d'entrée Laravel
│   │   ├── .htaccess                    # Configuration Apache
│   │   ├── favicon.ico                  # Favicon du site
│   │   ├── robots.txt                   # SEO - Robots crawlers
│   │   └── image1.png                   # Images du site
│   │
│   ├── storage/
│   ├── .env
│   ├── composer.json
│   └── artisan
│
└── README.md
```

## Organisation des Controllers Backend
Les controllers sont organisés par domaine métier :
Admin Controllers (app/Http/Controllers/admin/)

AdminAuthController - Authentification admin
AdminDashboardController - Tableau de bord admin
AdminReservationController - Gestion des réservations
MenuController - Gestion des menus
TempImageController - Gestion des images temporaires

Client Controllers (app/Http/Controllers/Client/)

ChangePasswordController - Modification du mot de passe
ClientProfileController - Gestion du profil client
ReservationController - Réservations client

Contact Controllers (app/Http/Controllers/contact/)

ContactController - Gestion des messages de contact
replyController - Réponses aux messages

Front Controllers (app/Http/Controllers/front/)

FrontMenuController - Affichage des menus côté client

General Controllers

UserAuthController - Authentification générale
Controller.php - Classe de base

Models Eloquent
Les Models représentent les entités principales :
app/Models/
├── User.php           # Utilisateurs (Admin / Client)
├── Menu.php           # Plats du restaurant
├── Message.php        # Messages de contact
├── Reservation.php    # Réservations de tables
└── TempImage.php      # Images temporaires
Mailing
Système d'envoi d'emails via Mailtrap :
app/Mail/
├── ContactEmail.php   # Email de confirmation de contact
└── ReplyMail.php      # Email de réponse du restaurant

Ces classes utilisent les variables Mailtrap configurées dans .env
Templates Email (Blade)
Les emails sont envoyés via des templates Blade situés dans resources/views/email/ :

contact.blade.php - Email de confirmation au client
Envoyé quand : Un client envoie un message de contact
Contient : Message de confirmation, référence du message
Destinataire : Email du client

reply.blade.php - Email de réponse du restaurant
Envoyé quand : L'admin répond à un message
Contient : Réponse, message original
Destinataire : Email du client

---

## Sécurité

L'application implémente plusieurs couches de sécurité :

-  **Authentification Sanctum** - Tokens JWT sécurisés
-  **Protection CSRF** - Tokens CSRF
-  **Validation Formulaires** - Frontend et Backend
-  **Hashage Mots de Passe** - Bcrypt
-  **Middleware Auth** - Routes protégées
-  **Middleware Admin** - Accès administrateur
-  **Gestion des Rôles** - Admin / Utilisateur

---

## Rôles et Permissions

### Admin
- Gestion complète du système
- Ajouter / modifier / supprimer des données
- Accès au dashboard


### Utilisateur
- Consultation des menus
- Réservation de tables
- Envoi de messages
- Modification du profil

---

## Base de Données

### Tables Principales(Table | Description)

| `users` | Utilisateurs de l'application |
| `menus` | Plats disponibles |
| `reservations` | Réservations de tables |
| `messages` | Messages clients |
| `temp_images` | Images temporaires |
| `personal_access_tokens` | Tokens Sanctum |

---

## Commandes Utiles

### Backend (Laravel)

```
# Démarrer le serveur
php artisan serve

# Migrations
php artisan migrate
php artisan migrate:fresh


# Cache et config
php artisan config:clear
php artisan cache:clear
php artisan route:clear
php artisan optimize:clear

# Stockage
php artisan storage:link
```

### Frontend (React)

```bash
# Installation
npm install

# Développement
npm run dev

# Build production
npm run build

# Preview du build
npm run preview
```

---

## Résolution des Erreurs Fréquentes

### Erreur CORS

```bash
composer require fruitcake/laravel-cors
```

### Erreur Storage

```bash
php artisan storage:link
```

### Erreur npm

```bash
rm -rf node_modules package-lock.json
npm install
```

### Erreur Clé Application

```bash
php artisan key:generate
```

---

## Licences

Ce projet utilise les technologies suivantes :
- **React** - MIT License
- **Laravel** - MIT License
- **MySQL** - GPL License
- **Bootstrap** - MIT License

---

## Notes Importantes

1.  Vérifiez que **PHP 8.x+** est installé
2.  Assurez-vous que **MySQL** est en cours d'exécution
3.  Utilisez **Node.js 16+** pour React
4.  Configurez correctement le fichier `.env`
5.  Exécutez les migrations avant de démarrer
6.  Utilisez **Sanctum** pour la sécurité de l'authentification

---


## 🎉 Conclusion

**Maison D&E** est une solution complète et sécurisée pour la gestion d'un restaurant. Avec son architecture moderne et ses fonctionnalités robustes, elle offre une expérience utilisateur optimale autant pour les clients que pour les administrateurs.



---

**Dernière mise à jour** : Mai 2026
