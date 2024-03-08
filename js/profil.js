var endpointGraphql = "https://learn.zone01dakar.sn/api/graphql-engine/v1/graphql";
var token = localStorage.getItem("token");
var userId;
console.log("token : ", token);

//test queryGraphql
const graphqlQueryUser = `
  query {
    user {
        id,
        login
    }  
  }
`;
const graphqlQueryTransaction = `
    query{
        transaction(where: {userId:{ _eq: ${userId} }}){
            id,
            type,
            amount,
            objectId,
            userId
        }  
    }
`


const GraphqlData = () => {
    fetch(endpointGraphql, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ query: graphqlQueryUser })
        })
        .then(response => response.json())
        .then(data => {
            // Récupérer l'id de l'utilisateur
            userId = data.data.user[0].id;
            let login = data.data.user[0].login;
            let profile = document.getElementById("login")
            profile.textContent = login
                // Mettre à jour le deuxième query avec l'id de l'utilisateur récupéré
            const graphqlQueryTransaction = `
                query {
                    progress (where: {userId:{ _eq: ${userId} }}){
                        id,
                        objectId,
                        userId,
                        grade,
                    }  
                }
            `;

            // Exécuter le deuxième query
            fetch(endpointGraphql, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ query: graphqlQueryTransaction })
                })
                .then(response => response.json())
                .then(transactionData => {
                    // let amount = transactionData.data.transaction[0].amount
                    console.log('Reponse GraphQL transaction:', transactionData.data.progress);
                    // let xp = document.getElementById("xp")
                    // xp.textContent = amount
                })
                .catch(error => {
                    console.error('Erreur lors de la requête GraphQL transaction:', error);
                });
        })
        .catch(error => {
            console.error('Erreur lors de la requête GraphQL user:', error);
        });
}

GraphqlData()