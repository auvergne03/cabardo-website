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