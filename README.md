# 🏛️ UCA Smart City Initiative - Landing Page

## 📋 Description du Projet

**UCA Smart City Initiative** est une landing page moderne et professionnelle pour l'Université Cadi Ayyad, présentant l'initiative transformatrice de Smart City de Marrakech.

### 🎯 Objectif
Créer une plateforme web élégante pour présenter:
- L'initiative Smart City de l'UCA
- Les quatre piliers d'excellence (Infrastructure, Mobilité, Énergie, Gouvernance)
- Les actualités et événements académiques
- Les programmes de formation et recherche
- Les partenaires stratégiques

### 🌟 Caractéristiques Principales
- ✨ **Design Moderne**: Interface épurée et professionnelle
- 🎨 **Responsive**: Compatible desktop, tablette, mobile
- 🖼️ **Images Authentiques**: Images officielles de l'UCA
- ⚡ **Performance**: Optimisé avec Vite
- 🎭 **Animations Fluides**: Hover effects et transitions
- 🌐 **Multi-langue**: Support Français/Anglais (prêt)

---

## 🛠️ Stack Technologique

| Technologie | Version | Usage |
|-------------|---------|-------|
| **React** | 18+ | Framework UI |
| **Vite** | 5+ | Build tool & Dev server |
| **JavaScript (ES6+)** | - | Langage |
| **Tailwind CSS** | (via inline styles) | Styling |
| **Node.js** | 16+ | Runtime |

---

## 📁 Structure du Projet

```
Smart Inov/
├── src/
│   ├── App.jsx          # Composant principal
│   ├── App.css          # Styles du composant (vide)
│   ├── main.jsx         # Point d'entrée React
│   ├── index.css        # Styles globaux
│   └── assets/          # Images et ressources
├── public/              # Fichiers statiques
├── index.html           # HTML racine
├── package.json         # Dépendances & scripts
├── vite.config.js       # Config Vite
├── tailwind.config.js   # Config Tailwind
├── postcss.config.js    # Config PostCSS
└── README.md            # Cette documentation
```

---

## 🚀 Installation & Setup

### Prérequis
- **Node.js** (v16 ou supérieur)
- **npm** (v8 ou supérieur)

Vérifiez votre installation:
```bash
node --version
npm --version
```

### Étapes d'Installation

#### 1️⃣ Cloner ou accéder au répertoire
```bash
cd "C:\Users\ZIAD\OneDrive\Desktop\Smart Inov"
```

#### 2️⃣ Installer les dépendances
```bash
npm install
```

Cela créera le dossier `node_modules/` avec toutes les dépendances nécessaires.

#### 3️⃣ Vérifier l'installation
```bash
npm list
```

---

## 💻 Commandes Disponibles

### 🔧 Démarrer le serveur de développement
```bash
npm run dev
```
Résultat:
```
  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```
📱 Accédez à: **http://localhost:5173/**

### 🏗️ Construire pour la production
```bash
npm run build
```
Crée un dossier `dist/` optimisé pour le déploiement.

### 👀 Aperçu du build de production
```bash
npm run preview
```
Teste localement la version de production.

### 🔍 Lint (Vérification de code)
```bash
npm run lint
```
Vérifie la qualité du code avec ESLint.

---

## 📚 Sections de la Landing Page

### 1. **Header Navigation** 
- Logo UCA
- Navigation: Accueil | Projets | Formation | Actualités
- Bouton "S'Inscrire"
- Topbar: Français | English | Contact

### 2. **Hero Section** 🎯
- Grande image de fond: Université UCA
- Titre: "Université Cadi Ayyad"
- Sous-titre: "Initiative Smart City Marrakech"
- CTA Buttons: "Découvrir le Projet" & "En Savoir Plus"

### 3. **Statistics Section** 📊
- 120K+ Étudiants et Chercheurs
- 15 Établissements Partenaires
- 45+ Laboratoires de Recherche
- 47 Années d'Excellence

### 4. **Piliers d'Excellence** 🏗️
4 cartes avec images réelles:
- **Infrastructure**: Villes intelligentes
- **Mobilité**: Transports durables
- **Énergie**: Gestion des ressources
- **Gouvernance**: Services numériques

### 5. **Featured News** 📰
Grande actualité principale:
- Lancement Officiel de l'Initiative Smart City 2026
- Image UCA officielle
- Description détaillée

### 6. **Actualités Grid** 📋
3 cartes d'actualités:
- Programme de Formation
- Séminaire International
- Appel à Projets

### 7. **Partenaires Stratégiques** 🤝
6 partenaires clés de l'université

### 8. **CTA Section** 💼
Call-to-action: "Participez à la Transformation"
- Bouton: "Soumettre un Projet"
- Bouton: "Nous Contacter"

### 9. **Footer** 🔗
- À propos de UCA Smart City
- Liens de navigation
- Informations de contact

---

## 🎨 Design & Couleurs

### Palette Couleur
```
Orange UCA (Accent)     : #C67037
Noir (Texte principal)  : #262626
Gris (Texte secondaire) : #6f6f6f
Gris clair (Borders)    : #E5E5E5
Blanc (Backgrounds)     : #fff
Gris fond               : #f9f9f9
```

### Animations
- **Hover Effects**: Lift-up, shadow, color change
- **Image Zoom**: Scale 1.08 - 1.1 au survol
- **Transitions**: 0.3-0.5s ease

---

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px (single column, stack vertical)
- **Tablet**: 768px - 1024px (2 colonnes)
- **Desktop**: > 1024px (3-4 colonnes)

Grid auto-fit avec `minmax()` pour adaptation fluide.

---

## 🔄 Workflow de Développement

### 1. Démarrer le serveur
```bash
npm run dev
```

### 2. Modifier les fichiers
- Éditez `src/App.jsx` pour le contenu
- Modifiez les styles inline
- Ajoutez des images dans `public/` ou utilisez des URLs externes

### 3. Hot Module Replacement (HMR)
Vite recharge automatiquement les changements dans le navigateur.

### 4. Tester
Ouvrez http://localhost:5173/ et testez en temps réel.

---

## 📦 Dépendances Principales

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^5.0.0",
    "eslint": "^8.0.0"
  }
}
```

---

## 🚀 Déploiement

### Build Production
```bash
npm run build
```

### Déployer le dossier `dist/`
Le dossier `dist/` contient tous les fichiers optimisés prêts pour:
- ☁️ GitHub Pages
- 🌐 Netlify
- 📡 Vercel
- 🖥️ Serveur personnel
- 🏢 Hébergement corporate

---

## 📝 Configuration

### `vite.config.js`
Configuration du serveur Vite et du build.

### `tailwind.config.js`
Configuration Tailwind CSS (si utilisé).

### `postcss.config.js`
Configuration PostCSS pour les transformations CSS.

### `eslint.config.js`
Configuration ESLint pour la qualité du code.

---

## 🐛 Troubleshooting

### Le serveur ne démarre pas?
```bash
# Vérifier Node.js
node --version

# Réinstaller les dépendances
rm -r node_modules package-lock.json
npm install

# Redémarrer le serveur
npm run dev
```

### Port 5173 déjà utilisé?
```bash
# Vite utilisera automatiquement le prochain port disponible
# Ou spécifiez un port différent dans vite.config.js
```

### Images ne s'affichent pas?
- Vérifier les URLs des images
- Vérifier la connexion internet (pour les images externes)
- Vérifier les fichiers dans `public/`

---

## 📞 Support & Contact

Pour toute question ou modification:
- **Email**: smartcity@uca.ma
- **Téléphone**: +212 5 24 43 46 00
- **Adresse**: Marrakech, Maroc

---

## 📄 License

© 2026 Université Cadi Ayyad - Smart City Initiative

---

## ✨ Contributeurs

- **Développement Frontend**: React + Vite
- **Design & UX**: Modern responsive design
- **Content**: UCA Smart City Initiative

---

**Version**: 1.0.0  
**Dernière mise à jour**: 18 Mai 2026
