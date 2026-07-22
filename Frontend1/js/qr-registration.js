async function registerParticipant() {

    const registrationData = {

        participant_name: document.getElementById("name").value.trim(),

        email: document.getElementById("email").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        event_id: document.getElementById("event_id").value.trim()

    };


    // Validation
    if (
        !registrationData.participant_name ||
        !registrationData.email ||
        !registrationData.phone ||
        !registrationData.event_id
    ) {
        alert("Please fill all fields");
        return;
    }


    if (!registrationData.email.includes("@")) {
        alert("Enter valid email");
        return;
    }


    try {

        // Register Participant
        const response = await fetch(
            `${API_URL}/registration/register`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(registrationData)
            }
        );


        if (!response.ok) {

            const error = await response.text();

            console.log(error);

            alert("Registration failed");

            return;
        }



        const registration = await response.json();


        console.log(
            "Registration Success:",
            registration
        );


        // Backend gives registration_id
        const registrationId =
            registration.registration_id;



        if (!registrationId) {

            alert("Registration ID not received");

            return;
        }



        console.log(
            "Registration ID:",
            registrationId
        );



        // Generate QR
        const qrResponse = await fetch(

            `${API_URL}/registration/${registrationId}/generate-qr`,

            {
                method: "POST"
            }

        );



        if (!qrResponse.ok) {

            const error = await qrResponse.text();

            console.log(error);

            alert("QR generation failed");

            return;

        }



        const qrData = await qrResponse.json();


        console.log(
            "QR Response:",
            qrData
        );



        // Display QR

        const qrImage =
            document.getElementById("qrImage");



        if (qrData.qr_url) {


            qrImage.src =
                "http://127.0.0.1:8000" 
                + qrData.qr_url;


            qrImage.style.display = "block";


        }

        else {


            console.log(qrData);

            alert(
                "QR generated but image path missing"
            );

        }



    }

    catch(error) {


        console.error(error);


        alert(
            "Backend connection error"
        );

    }

}