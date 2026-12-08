var advisories = [
    "EDSA Northbound: lane closure for road repair, expect heavy traffic.",
    "Flood-control works ongoing along the river corridor. Use alternate routes.",
    "Bridge inspection this weekend: reduced lanes from 10 PM to 4 AM.",
    "Road widening near the national highway: drive slowly, workers ahead."
];
var advisoryIndex = 0;
var months = ["January", "February", "March", "April", "May", "June",
              "July", "August", "September", "October", "November", "December"];
var MAX_MESSAGE = 200;

function init() {
    showGreeting();
    updateClock();
    showAdvisory();
    setupCards();
    setupButtons();

    setInterval(updateClock, 1000);     
    setInterval(showAdvisory, 4000);    

    console.log("DPWH prototype loaded.");
}

function showGreeting() {
    var now = new Date();
    var hour = now.getHours();
    var greeting;

    if (hour < 12) {
        greeting = "Good morning";
    } else if (hour < 18) {
        greeting = "Good afternoon";
    } else {
        greeting = "Good evening";
    }

    document.getElementById("greeting").innerHTML = greeting + ", citizen!";
}

function updateClock() {
    var now = new Date();
    var hour = now.getHours();
    var min = now.getMinutes();
    var sec = now.getSeconds();

    // Add a leading zero so 9:5:3 shows as 9:05:03
    if (min < 10) { min = "0" + min; }
    if (sec < 10) { sec = "0" + sec; }

    var dateText = months[now.getMonth()] + " " + now.getDate() + ", " + now.getFullYear();
    document.getElementById("clock").innerHTML = dateText + " | " + hour + ":" + min + ":" + sec;
}

function showAdvisory() {
    var box = document.getElementById("advisory");
    box.innerHTML = "Road advisory: " + advisories[advisoryIndex];

    advisoryIndex++;
    if (advisoryIndex >= advisories.length) {
        advisoryIndex = 0;      // go back to the first message
    }
}

function setupCards() {
    var cards = document.getElementsByTagName("article");

    // Loop through every card (PDF p.31: for loop)
    for (var i = 0; i < cards.length; i++) {
        // Event handlers set through the DOM (PDF p.43)
        cards[i].onmouseover = cardOver;
        cards[i].onmouseout = cardOut;

        // Find the link inside this card (PDF p.36: getElementsByTagName on an element)
        var link = cards[i].getElementsByTagName("a")[0];
        link.onclick = cardLinkClicked;
    }
}