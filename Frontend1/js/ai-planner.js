async function generatePlan() {

    const eventData = {
        event_name: document.getElementById("event_name").value,
        event_type: document.getElementById("event_type").value,
        participants: Number(document.getElementById("participants").value),
        budget: Number(document.getElementById("budget").value),
        venue: document.getElementById("venue").value
    };


    try {

        const response = await fetch(`${API_URL}/ai/event-plan`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(eventData)
        });


        const result = await response.json();

        document.getElementById("output").innerText =
              result.result;  


    } catch(error) {

        console.error(error);

        document.getElementById("output").innerText =
            "Error generating AI plan";

    }

}