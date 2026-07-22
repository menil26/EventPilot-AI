async function loadDashboard() {

    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "index.html";
        return;
    }

    // Events Count
    try {
        let response = await fetch(API_URL + "/events/");
        let events = await response.json();

        document.getElementById("eventsCount").innerHTML = events.length;
    } catch (error) {
        console.error("Events Error:", error);
        document.getElementById("eventsCount").innerHTML = "0";
    }

    // Budget Count
    try {
        let response = await fetch(API_URL + "/budget/");
        let budget = await response.json();

        document.getElementById("budgetCount").innerHTML = budget.length;
    } catch (error) {
        console.error("Budget Error:", error);
        document.getElementById("budgetCount").innerHTML = "0";
    }

    // Volunteer Count
    try {
        let response = await fetch(API_URL + "/volunteers/");
        let volunteers = await response.json();

        document.getElementById("volunteerCount").innerHTML = volunteers.length;
    } catch (error) {
        console.error("Volunteer Error:", error);
        document.getElementById("volunteerCount").innerHTML = "0";
    }

    // Registration Count
    try {
        let response = await fetch(API_URL + "/registration/");
        let registrations = await response.json();

        document.getElementById("registrationCount").innerHTML = registrations.length;
    } catch (error) {
        console.error("Registration Error:", error);
        document.getElementById("registrationCount").innerHTML = "0";
    }
}

function logout() {
    localStorage.removeItem("token");
    window.location.href = "index.html";
}

loadDashboard();