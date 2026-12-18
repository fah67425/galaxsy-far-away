let credits = 500;
let fuel = 200;
let discovers = 0;
let research = 0;
let totalship = 3;
let shipshopopened = false;
let totalfleet = 0;
let missiontimer;
let timeleft = 5;
let attemptleft = 1;
let missionactive = false;
let oddcircle = 0;
let currentship = "";

const circles = [
    document.getElementById("circle0"),
    document.getElementById("circle1"),
    document.getElementById("circle2")
];

let ships = [
    //{name: "scout", type: "exploration", status: "available"},
    //{name: "explorer", type: "researcher", status: "available"},
    //{name: "fighter", type: "combat", status: "available"}
];


function displayships() {
    const shiplist = document.getElementById("shiplist");

    shiplist.innerHTML = "";

    ships.forEach(ship => {
        const card = document.createElement("div");

        card.className = "shipcard";

        card.innerHTML = `
        <h3>${ship.name}</h3>
        <p>${ship.type}</p>
        <p class="shipstatus">${ship.status}</p>
        `;

        shiplist.appendChild(card);
    });

    updateshipselection();
    //displayships();
    document.getElementById("fleetcount").textContent = ships.length + " / 3 ships";
    //document.getElementById("fleetcount").textContent = totalfleet + " / 3 ships";
}

function openshipshop() {
    if (shipshopopened) return;

    document.getElementById("shipshop").style.display = "block";

    shipshopopened = true;
}

function closeshipshop() {
    if (!shipshopopened) return;

    document.getElementById("shipshop").style.display = "none";

    shipshopopened = false;
}

function buyship(ship) {
    let price = 0;
    let type = "";
    let fleet = document.createElement("h3");

    if (ship === "scout") {
        price = 200;
        type = "exploration";
    }

    else if (ship === "fighter") {
        price = 300;
        type = "combat";
    }

    else {
        price = 400;
        type = "researcher";
    }

    if (credits < price) {
        alert("not enough credits!");
        return;
    }

    credits -= price;
    totalfleet += 1;
    ships.push({name: ship, type: type, status: "available"});

    fleet.textContent = totalfleet + ". " + ship + " ship";
    document.getElementById("ownedship").appendChild(fleet);

    document.getElementById("buy" + ship).disabled = true;
    document.getElementById("buy" + ship).textContent = "OWNED";

    updatecredits();
    displayships();
    updateshipselection();
}

function updatecredits() {
    document.getElementById("credits").textContent = credits;
}

function staravoidstar(shipname) { //messed up func
    currentship = shipname;
    timeleft = 5;
    attemptleft = 1;
    missionactive = true;
    //adv
    if (shipname === "scout") {
        timeleft = 8;
    }

    if (shipname === "fighter") {
        attemptleft = 2;
    }

    document.getElementById("avoidstarscreen").style.display = "block";
    document.getElementById("gameresult").textContent = "";

    circles.forEach(circle => circle.disabled = false);

    updatemissiondisplay();
    createcircles();
    clearInterval(missiontimer);

    missiontimer = setInterval(() => {
        timeleft--;
        updatemissiondisplay();

        if (timeleft <= 0) {
            endmission(false);
        }
    }, 1000);
}

function createcircles() {
    oddcircle = Math.floor(Math.random() * 3);

    let normalcolor = "#38dbf8";
    let differentcolor = currentship === "explorer" ? "#facc15" : "#f97316";

    circles.forEach((circle, index) => {
        circle.style.background = index === oddcircle ? differentcolor : normalcolor;
    });
}

function updatemissiondisplay() {
    document.getElementById("gametimer").textContent = "time: " + timeleft;
    document.getElementById("gameattempt").textContent = "attempts: " + attemptleft;
}

circles.forEach((circle, index) => {
    circle.addEventListener("click", () => {
        if (!missionactive) return;

        if (index === oddcircle) {
            endmission(true);
        } else {
            attemptleft--;
            updatemissiondisplay();

            if (attemptleft <= 0) {
                endmission(false);
            }
        }
    });
});

function endmission(success) {
    missionactive = false;
    clearInterval(missiontimer);

    circles.forEach(circle => circle.disabled = true);

    const result = document.getElementById("gameresult");

    if (success) {
        research += 20;
        credits += 30;
        result.textContent = "MISSION SUCCESS, +20 RESEARCH POINTS +50 CREDITS";
        document.getElementById("research").textContent = research;
    } else {
        fuel = Math.max(0, fuel - 10);
        result.textContent = "mission failed! -10 fuel";
        document.getElementById("fuels").textContent = fuel;
    }

    const ship = ships.find(item => item.name === currentship);
    if (ship) ship.status = "available";

    displayships();
    updatecredits();
}

function updateshipselection() {
    const selection = document.getElementById("shipselection");
    selection.innerHTML = `<option value="">choose a ship</option>`;

    ships.forEach(ship => {
        const option = document.createElement("option");
        option.value = ship.name;

        if (ship.status === "available") {
            option.textContent = ship.name;
        } else {
            option.textContent = `${ship.name} (${ship.status})`;
            option.disabled = true; 
        }

        selection.appendChild(option);
    });
}

//development
function openshiplaunch() {
    document.getElementById("launchsection").style.display = "block";
}

function closeshiplaunch() {
    document.getElementById("launchsection").style.display = "none";
}

document.getElementById("launchbtn").addEventListener("click", () => {
    const selectedship = document.getElementById("shipselection").value;
    const message = document.getElementById("launchmesssage");
    const conf = confirm("launch " + selectedship + "?");

    if (!confirm) return;

    if (!selectedship) {
        message.textContent = "please select an available ship!";
        return;
    }

    const ship = ships.find(item => item.name === selectedship);

    if (!ship || ship.status !== "available") {
        message.textContent = "this ship is unavailable";
        return;
    }

    ship.status = "on mission";
    displayships();
    updateshipselection();

    message.textContent = selectedship + " launched successfully!";

    document.getElementById("launchsection").style.display = "none";
    staravoidstar(selectedship);
})

document.getElementById("closemission").addEventListener("click", () => {
    if (missionactive) {
        endmission(false);
    }

    document.getElementById("avoidstarscreen").style.display = "none";
})
//displayships();