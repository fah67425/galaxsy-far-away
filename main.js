let credits = 500;
let fuel = 200;
//let discovers = 0;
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
let notifytimer;
let mission1completed = false;
let mission2completed = false;
let purchasedfuelsaver = false;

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

    shownotification("you bought " + ship + "ship", "");
    updatecredits();
    displayships();
    updateshipselection();
}

function updatecredits() {
    document.getElementById("credits").textContent = credits;
}

function staravoidstar(shipname) { //messed up func
    if (fuel < 100) {
        alert("at least 100 fuel needed, refuel your ship b4 start a mission!");
        return;
    }

    shownotification("you are on mission");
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
    document.getElementById("currentexpedition").textContent = "current expedition: " + shipname;
    document.getElementById("currentexpedition").classList.add("crnt");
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
        credits += 100;
        fuel -= 20;
        result.textContent = "MISSION SUCCESS, +20 RESEARCH POINTS +100 CREDITS";
        document.getElementById("research").textContent = research;
        document.getElementById("fuels").textContent = fuel;
        shownotification("mission passed :)", "you earned 20 research coins and 100 credits")
    } else {
        fuel = Math.max(0, fuel - 30);
        result.textContent = "mission failed! -30 fuel";
        document.getElementById("fuels").textContent = fuel;
    }

    const ship = ships.find(item => item.name === currentship);
    if (ship) ship.status = "available";

    document.getElementById("currentexpedition").textContent = "current expedition: none";
    document.getElementById("currentexpedition").classList.remove("crnt");
    planet();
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

function shownotification(message, desc) {
    document.getElementById("notify").style.display = "block";
    document.getElementById("notify").classList.remove("notification");

    void document.getElementById("notify").offsetWidth;
    document.getElementById("notify").classList.add("notification");

    document.getElementById("mainnotify").textContent = message;
    document.getElementById("notifydesc").textContent = desc;

    clearTimeout(notifytimer);

    notifytimer = setTimeout(function() {
        document.getElementById("notify").style.display = "none";
    }, 3000);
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
});

document.getElementById("closemission").addEventListener("click", () => {
    if (missionactive) {
        endmission(false);
    }

    document.getElementById("avoidstarscreen").style.display = "none";
});

function refuel() {
    if (fuel >= 200) {
        alert("your fuel is full, no need to refuel it!");
        return;
    }

    fuel += 50;
    credits -= 50;
    document.getElementById("fuels").textContent = fuel;
    updatecredits();
    shownotification("your ship is refuel", "+50 fuel, -50 coins");

    if (fuel >= 200) {
        fuel = 200;
    }
}

function planet() {
    if (research < 20) return;

    if (research >= 60 && !mission2completed) {
        document.getElementById("mercurylock").textContent = "unlocked";
        document.getElementById("mercurylock").classList.add("unlocked");
        mission2completed = true;
        credits += 300;

        setTimeout(function() {
            shownotification("mission 2 completed!", "you has umlocked mercury planet! +300 credits");
        }, 3000);
    }

    if (!mission1completed) {
        document.getElementById("marslock").textContent = "unlocked";
        document.getElementById("marslock").classList.add("unlocked");
        mission1completed = true;
        credits += 190;

        setTimeout(function() {
            shownotification("completed mission 1", "you has unlocked mard planet! +190 credits");
        }, 3000);
    }

    updatecredits();
}

function buytool(item) {
    let price = 0;

    if (item === "fuelsaver") {
        price = 200;
        if (credits < price) {
            alert("not enough credits!");
        }
        purchasedfuelsaver = true;
        document.getElementById("buyfuelsaver").disabled = true;
    }

    credits -= price;
    updatecredits();
}

function opentoolsshop() {
    document.getElementById("tooltoolshop").style.display = "block";
}

function closetoolshop() {
    document.getElementById("tooltoolshop").style.display = "none";
}