var endpointGraphql = "https://learn.zone01dakar.sn/api/graphql-engine/v1/graphql";
var token = localStorage.getItem("token");
var userId;
console.log("token : ", token);

//test queryGraphql
const graphqlQueryUser = `
  query {
    user {
        id,
        login,
        profile,
        attrs
    }  
    transaction(where: {type: {_eq: "xp"}, path: {_like: "/dakar/div-01%"}}) {
        id,
        type,
        amount,
        objectId,
        userId,
        path,
        eventId,
        attrs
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
    object(where: {type :{_eq : project}}){
        id,
        name,
        type,
        attrs,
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
            profile.textContent = "Login : "+login
            console.log('Reponse GraphQL transaction:', data.data.transaction);
            var res=0;
            data.data.transaction.forEach(e => {
                var tab = e.path.split('/')
                if (tab.length == 4){
                    res += e.amount
                }
            });
            let xp = document.getElementById("xp")
            xp.textContent = res + "xp"
            console.log(res);
        })
        .catch(error => {
            console.error('Erreur lors de la requête GraphQL user:', error);
        });
}

GraphqlData()