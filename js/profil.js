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
    transaction(where:{type : {_eq : xp} }){
        id,
        type,
        amount,
        objectId,
        userId,
        path,
        eventId
    }  
    progress(where:{isDone : {_eq : true} }){
        id,
        objectId,
        userId,
        grade,
        isDone,
        path,
        eventId,
        campus,
        groupId
    }  
    result {
        id
      }
    
  }
`;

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
            let amount = data.data.transaction[0].amount
            console.log('Reponse GraphQL transaction:', data.data.transaction);
            let xp = document.getElementById("xp")
            xp.textContent = amount
            var res=0;
            data.data.transaction.forEach(e => {
                res += e.amount
            });
            console.log(res);
        })
        .catch(error => {
            console.error('Erreur lors de la requête GraphQL user:', error);
        });
}

GraphqlData()