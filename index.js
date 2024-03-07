const credentials = {
    username: "mandaw",
    password: "Capoute@21"
};

// Encodez les informations d'identification en base64
const base64Credentials = btoa(`${credentials.username}:${credentials.password}`);

// Construisez l'en-tête Authorization pour Basic authentication
const headers = {
    'Authorization': `Basic ${base64Credentials}`,
    'Content-Type': 'application/json'
};

// Effectuez une requête POST à l'endpoint /api/auth/signin
fetch('https://learn.zone01dakar.sn/api/auth/signin', {
        method: 'POST',
        headers: headers
    })
    .then(response => response.json())
    .then(data => {
        if (typeof(data) == "string") {
            console.log("le token : ", data)
        } else {
            console.log("your credential is incorrect");
        }
        // Utilisez le jeton JWT pour accéder à l'API GraphQL
        // Faites vos requêtes GraphQL ici
    })
    .catch(error => {
        console.error('Erreur lors de la requête :', error);
    });



console.log("hello");