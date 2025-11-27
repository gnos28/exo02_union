# Exercice TypeScript : Typage de Données

## Contexte
Vous avez reçu un fichier `main.ts` contenant du code JavaScript valide, mais non typé. Votre objectif est d'ajouter les annotations de types nécessaires pour rendre le code robuste et conforme aux spécifications ci-dessous.

**Important :** Vous ne devez pas créer de fonctions. L'exercice se concentre uniquement sur la modélisation des données.

## Pré-requis
- Vous pouvez exécuter le code avec `ts-node-dev main.ts` (ou simplement le vérifier via votre IDE).
- Utilisez les concepts suivants :
    - Primitifs (string, number, boolean)
    - Unions (`|`) et Intersections (`&`)
    - Tableaux (`[]`) et Tuples (`[type, type]`)
    - Alias de type (`type`) ou Interfaces (`interface`)
    - `as const` et `typeof`

## Instructions

Modifiez le fichier `main.ts` pour réaliser les tâches suivantes :

1.  **Variables simples et Unions** :
    - Typez `userId` pour qu'il accepte soit un nombre, soit une chaîne de caractères.
    - Typez `statusUser` pour n'accepter que les valeurs : `'active'`, `'inactive'` ou `'pending'`.

2.  **Tableaux et Tuples** :
    - Typez `userLocation` comme un Tuple représentant des coordonnées GPS (latitude, longitude).
    - Typez `skills` comme un tableau de chaînes de caractères.

3.  **Objets et Alias** :
    - Créez un type ou une interface nommé `User` correspondant à la structure de l'objet `currentUser` (avec `role` restreint aux valeurs `'admin'`, `'editor'`, `'viewer'`).
    - Appliquez ce type à la variable `currentUser`.

4.  **Intersections** :
    - Définissez un type `Metadata` contenant :
        - `createdAt`: Date
        - `updatedAt`: Date
    - Créez un nouveau type `DatabaseEntry` qui est l'intersection de `User` et `Metadata`.
    - Appliquez ce type à la variable `userLog`.

5.  **Constantes et typeof** :
    - Utilisez `as const` sur l'objet `appConfig` pour le rendre immuable (lecture seule).
    - Créez un type `AppConfig` dynamiquement à partir de la variable `appConfig` en utilisant `typeof`.

---
Bon courage !
