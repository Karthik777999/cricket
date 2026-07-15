// ==============================
// Player Data
// ==============================

const players = [
{
    name: "Virat Kohli",
    role: "Batsman",
    team: "India",
    credits: 10,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTclrbY8ONOn4WqyHMsQ2bVoRdEPhBmR1zYHsWWXIkEoA&s=10"
},
{
    name: "Rohit Sharma",
    role: "Batsman",
    team: "India",
    credits: 9.5,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXfDqcXvQf97Cs0dVJ8BhnLPaEu6RG0pMSa_ctACG7UA&s=10"
},
{
    name: "MS Dhoni",
    role: "Wicket Keeper",
    team: "India",
    credits: 9,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToQrhjDjiwht-mZZ6iEyeFOPqT0zBCGKSaJ7rtg9bcCA&s=10"
},
{
    name: "Hardik Pandya",
    role: "All-Rounder",
    team: "India",
    credits: 9,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO_RrlMehgZLhc0P2Fw_OUymThU9Q4TZH8V7YvOLHpHQ&s=10"
},
{
    name: "Jasprit Bumrah",
    role: "Bowler",
    team: "India",
    credits: 9.5,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6jclARKLh8v3vss-jwEf9XE1DPsC1-ZC85xzr0WcWEw&s=10"
},
{
    name: "Shubman Gill",
    role: "Batsman",
    team: "India",
    credits: 9,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK2PDQJMmcgMYHUsGuI8ov9K7IOlw2kLRPKt6GaQzeiw&s=10"
},
{
    name: "Mohammed Shami",
    role: "Bowler",
    team: "India",
    credits: 8.5,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-hCSuWdOBaWLwKytODbF1-CRpt_AnfqjWMdDMzTaINQ&s=10"
},
{
    name: "Ravindra Jadeja",
    role: "All-Rounder",
    team: "India",
    credits: 9,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaawYW5lqU1sHfvmXv8M2jZzKYlS1Umow7jOCFD9ZPzg&s=10"
},
{
    name: "KL Rahul",
    role: "Wicket Keeper",
    team: "India",
    credits: 8.5,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlkOao3GtR4WkyC2yG8lAKCbPGkUNNlQc_cbtao_DC9w&s=10"
},
{
    name: "Shreyash Iyer",
    role: "Batsman",
    team: "India",
    credits: 9,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFQ5thNtlIglHO1C3REVajm-ro-Dp9z9sJQQvxeVvDcw&s=10"
},
{
    name: "bhuvaneshwar Kumar",
    role: "Bowler",
    team: "India",
    credits: 8,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8i5ZF30pd62IU0pOa-N0S2G3_BZyvSZQw5kY94ZDLxw&s=10"
},
{
    name: "raina",
    role: "Bowler",
    team: "India",
    credits: 8.5,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtem9YR8q1dQKGixPblQZIUNHkzJCpMaP1Q5u51n1_8Q&s=10"
}
];

// ==============================
// Variables
// ==============================

const playerContainer = document.querySelector(".player-container");
const search = document.getElementById("search");

let selectedPlayers = [];
let creditsLeft = 100;

// ==============================
// Display Players
// ==============================

function displayPlayers(data){

playerContainer.innerHTML = "";

data.forEach(player=>{

const card = document.createElement("div");

card.className = "player-card";

card.innerHTML = `

<img src="${player.image}" alt="">

<div class="player-info">

<h3>${player.name}</h3>

<p>${player.role}</p>

<p>${player.team}</p>

<p>Credits : ${player.credits}</p>

<button onclick="selectPlayer('${player.name}')">

Select

</button>

</div>

`;

playerContainer.appendChild(card);

});

}

displayPlayers(players);

// ==============================
// Search
// ==============================

search.addEventListener("keyup",()=>{

const value = search.value.toLowerCase();

const filtered = players.filter(player=>

player.name.toLowerCase().includes(value)

);

displayPlayers(filtered);

});

// ==============================
// Select Player
// ==============================

function selectPlayer(name){

const player = players.find(p=>p.name===name);

if(selectedPlayers.includes(name))
{
alert("Player already selected!");
return;
}

if(selectedPlayers.length>=11)
{
alert("Only 11 players allowed.");
return;
}

if(creditsLeft-player.credits<0)
{
alert("Not enough credits!");
return;
}

selectedPlayers.push(name);

creditsLeft-=player.credits;

updateSummary();

saveTeam();

alert(player.name+" added successfully.");

}

// ==============================
// Update Summary
// ==============================

function updateSummary(){

document.getElementById("count").innerHTML =
selectedPlayers.length+" / 11";

document.getElementById("credits").innerHTML =
creditsLeft.toFixed(1);

}

// ==============================
// Local Storage
// ==============================

function saveTeam(){

localStorage.setItem(

"fantasyTeam",

JSON.stringify(selectedPlayers)

);

localStorage.setItem(

"credits",

creditsLeft

);

}

// ==============================
// Load Team
// ==============================

function loadTeam(){

const team =
JSON.parse(localStorage.getItem("fantasyTeam"));

const credits =
localStorage.getItem("credits");

if(team){

selectedPlayers=team;

}

if(credits){

creditsLeft=parseFloat(credits);

}

updateSummary();

}

loadTeam();

// ==============================
// Preview Button
// ==============================

document
.getElementById("previewBtn")
.addEventListener("click",()=>{

if(selectedPlayers.length==0){

alert("No players selected.");

return;

}

alert(

"Your Fantasy XI\n\n"+

selectedPlayers.join("\n")

);

});