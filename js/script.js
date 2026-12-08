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

    for (var i = 0; i < cards.length; i++) {
        cards[i].onmouseover = cardOver;
        cards[i].onmouseout = cardOut;

        var link = cards[i].getElementsByTagName("a")[0];
        link.onclick = cardLinkClicked;
    }
}

function cardOver() {
    this.style.boxShadow = "0 6px 16px rgba(0, 0, 0, 0.25)";
    this.style.marginTop = "-4px";
}

function cardOut() {
    this.style.boxShadow = "";
    this.style.marginTop = "";
}

function cardLinkClicked() {
    var card = this.parentNode;
    var title = card.getElementsByTagName("h3")[0].innerHTML;
    var message;

    switch (title) {
        case "Procurement Portal":
            message = "The Procurement Portal is not available in this prototype yet.";
            break;
        case "Live Road Advisory Tool":
            message = "The road map is not available in this prototype yet.";
            break;
        case "Infrastructure Project Dashboard":
            message = "The project dashboard is not available in this prototype yet.";
            break;
        default:
            message = "This page is not available yet.";
    }

    alert(message);    
    return false;
}

function setupButtons() {
    document.getElementById("ctaButton").onclick = ctaClicked;
}

function ctaClicked() {
    if (confirm("Go to the Key Portal Features section?")) {
        document.location = "#features";
    }
    return false;
}

function toggleAbout() {
    var more = document.getElementById("aboutMore");
    var button = document.getElementById("toggleAbout");

    if (more.style.display == "none") {
        more.style.display = "block";
        button.innerHTML = "Show less";
    } else {
        more.style.display = "none";
        button.innerHTML = "Read more";
    }
}

function updateCount() {
    var text = document.feedbackForm.message.value;
    document.getElementById("charCount").innerHTML = text.length + " / " + MAX_MESSAGE;
}

function checkForm() {
    var valid = true;
    var name = document.feedbackForm.fullName.value;
    var email = document.feedbackForm.email.value;
    var message = document.feedbackForm.message.value;

    document.getElementById("nameError").style.display = "none";
    document.getElementById("emailError").style.display = "none";
    document.getElementById("messageError").style.display = "none";

    if (name == "") {
        document.getElementById("nameError").style.display = "inline";
        valid = false;
    }

    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        document.getElementById("emailError").style.display = "inline";
        valid = false;
    }

    if (message == "" || message.length > MAX_MESSAGE) {
        document.getElementById("messageError").style.display = "inline";
        valid = false;
    }

    if (valid) {
        alert("Thank you, " + name + "! Your feedback was received (prototype only).");
        document.feedbackForm.reset();
        updateCount();
        return false;
    }

    return false;
}