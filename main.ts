// --- 1. Variables primitives et Unions ---

// Instructions : Typer cette variable pour accepter un nombre OU une chaine de caractères
let userId;
userId = 42;
userId = "user_42";

// Instructions : Typer cette variable pour n'accepter que 'active', 'inactive' ou 'pending'
let statusUser;
statusUser = "active";


// --- 2. Tableaux et Tuples ---

// Instructions : Typer comme un Tuple de deux nombres [latitude, longitude]
let userLocation = [48.8566, 2.3522];

// Instructions : Typer comme un tableau de chaines de caractères
let skills = ["js", "ts", "react"];


// --- 3. Objets, Alias et Interfaces ---

// Instructions : Définir le type 'User' ici.
// Le champ 'role' doit être une union littérale : 'admin' | 'editor' | 'viewer'


// Instructions : Appliquer le type 'User' à cette variable
let currentUser = {
    id: 101,
    username: "Alice",
    email: "alice@example.com",
    role: "admin",
    isVerified: true
};


// --- 4. Intersections ---

// Instructions : Définir le type 'Metadata' ici (createdAt: Date, updatedAt: Date)


// Instructions : Définir le type 'DatabaseEntry' comme intersection de 'User' et 'Metadata'


// Instructions : Appliquer le type 'DatabaseEntry' à cette variable
let userLog = {
    id: 102,
    username: "Bob",
    email: "bob@example.com",
    role: "viewer",
    isVerified: false,
    createdAt: new Date(),
    updatedAt: new Date()
};


// --- 5. as const et typeof ---

// Instructions : Utiliser 'as const' pour figer les valeurs
const appConfig = {
    apiUrl: "https://api.example.com/v1",
    timeout: 5000,
    retries: 3
};

// Instructions : Créer le type 'AppConfig' à partir de l'objet 'appConfig' via 'typeof'
type AppConfig = any; // Remplacer 'any'
