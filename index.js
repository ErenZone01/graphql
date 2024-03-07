// const credentials = {
//     username: "mandaw",
//     password: "Capoute@21"
// };
const credentials = {
    username: "bsall",
    password: "Coumba98@"
};

var token = "";
var endpointLogin = "https://learn.zone01dakar.sn/api/auth/signin"
var endpointGraphql = "https://learn.zone01dakar.sn/api/graphql-engine/v1/graphql"

//test queryGraphql
const graphqlQuery = `
  query {
    user {
        id,
        login
    }    
  }
`;

const login = () => {
    // Encodez les informations d'identification en base64
    const base64Credentials = btoa(`${credentials.username}:${credentials.password}`);

    // Construisez l'en-tête Authorization pour Basic authentication
    const headers = {
        'Authorization': `Basic ${base64Credentials}`,
        'Content-Type': 'application/json'
    };

    // Effectuez une requête POST à l'endpoint /api/auth/signin
    fetch(endpointLogin, {
        method: 'POST',
        headers: headers
    })
        .then(response => response.json())
        .then(data => {
            if (typeof (data) == "string") {
                token = data
                console.log("le token : ", data)
                GraphqlData();
            } else {
                console.log("your credential is incorrect");
            }
            // Utilisez le jeton JWT pour accéder à l'API GraphQL
            // Faites vos requêtes GraphQL ici
        })
        .catch(error => {
            console.error('Erreur lors de la requête :', error);
        });

}

login()

const GraphqlData = () => {
    fetch(endpointGraphql, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ query: graphqlQuery })
    })
    .then(response => response.json())
    .then(data =>{
        console.log('Reponse GraphQL:', data.data.user[0])
    })
    .catch(error =>{
        console.error('Erreur lors de la requête GraphQL:', error)
    })
}