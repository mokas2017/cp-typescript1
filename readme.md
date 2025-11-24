# Instructions

1. Définissez une interface nommée **Véhicule** avec les propriétés suivantes :
   - `make` de type `string`
   - `model` de type `string`
   - `year` de type `number`
   - une méthode `start` qui renvoie `void` et affiche `Engine started` dans la console.

2. Implémentez une classe nommée **Voiture** qui implémente l’interface **Véhicule**. La classe doit :
   - posséder un constructeur qui initialise `make`, `model` et `year`,
   - implémenter `start` pour afficher `Car engine started` dans la console.

3. Créez une instance de la classe **Car** avec des valeurs pour `make`, `model` et `year`.

4. Appelez la méthode `start` sur cette instance afin de vérifier que le message attendu apparaît dans la console.

5. Compilez le code TypeScript en JavaScript puis exécutez-le pour confirmer le bon fonctionnement.TypeScript Checkpoint – Interface & Classe (Véhicule / Voiture)

Ce projet est un exercice TypeScript visant à pratiquer :

La création d’une interface

L’implémentation d’une classe

L’utilisation d’un constructeur

L’implémentation d’une méthode

La compilation TypeScript → JavaScript

L’exécution d’un fichier compilé

🚗 Objectif de l’exercice

Créer une interface nommée Véhicule et une classe Voiture en TypeScript.

L’interface doit contenir :

make: string

model: string

year: number

start(): void
👉 Affiche "Engine started" dans la console

La classe Voiture doit :

Implémenter l’interface Véhicule

Posséder un constructeur qui initialise make, model, year

Redéfinir start() pour afficher :
"Car engine started"

🧩 Exemple de code complet (index.ts)
interface Vehicule {
  make: string;
  model: string;
  year: number;
  start(): void;
}

class Voiture implements Vehicule {
  constructor(
    public make: string,
    public model: string,
    public year: number
  ) {}

  start(): void {
    console.log("Car engine started");
  }
}

const myCar = new Voiture("Toyota", "Corolla", 2020);
myCar.start();

🛠️ Installation & Configuration
1️⃣ Cloner le dépôt
git clone https://github.com/mokas2017/cp-typescript1.git
cd cp-typescript1

2️⃣ Installer TypeScript (si nécessaire)

Globalement :

npm install -g typescript


Ou localement dans le projet :

npm install typescript --save-dev

3️⃣ Compiler le code TypeScript
tsc index.ts


Cela génère un fichier index.js.

4️⃣ Exécuter le code JavaScript
node index.js


Résultat attendu :

Car engine started

📂 Structure du projet
cp-typescript1/
│
├── Check1.ts
├── Check1.js        (généré après compilation)
├── tsconfig.json   (optionnel si ajouté)
└── README.md

📦 tsconfig.json (optionnel mais recommandé)

Tu peux ajouter ce fichier pour configurer TypeScript :

{
  "compilerOptions": {
    "target": "ES2017",
    "module": "commonjs",
    "strict": true,
    "outDir": "./dist"
  },
  "include": ["index.ts"]
}


Compilation :

tsc
node dist/index.js

👤 Auteur

med karim slouma