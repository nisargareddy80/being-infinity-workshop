const users =[
     {
    "name" : "Jane",
    "image" :"Jane.png",
    "gender" : "female"
},
{
    "name":"john",
    "image":"john.png",
    "gender":"male"
} 
] 
var curid = 0;
function toggleUser(){
    if(curid ==0){
        curid = 1;
    } else {
        curid = 0;
    }
    const userName = document.getElementById("user-name");
    const userImage = document.getElementById("user-image");
    const userGender = document.getElementById("user-gender");
    userName.innerText = users[curid].name;
    userImage.src = users[curid].image;
    userGender.innerText = users[curid].gender;
}
function randomUser(){
    fetch("https://randomuser.me/api/")
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        const userGender = document.getElementById("user-gender");
        const userName = document.getElementById("user-name");
        const userImage = document.getElementById("user-image");
        userName.innerText = data.results[0].name.first;
        userImage.src = data.results[0].picture.large;
        userGender.innerText = data.results[0].gender;
});
}