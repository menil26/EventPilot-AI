const API_URL = "http://127.0.0.1:8000";


async function registerParticipant() {

    const registrationData = {

        participant_name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        event_id: document.getElementById("event_id").value

    };


    try {

        // Register Participant API

        const response = await fetch(`${API_URL}/registration/register`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(registrationData)

        });


        if (!response.ok) {

            const errorText = await response.text();

            console.log("Registration Error:", errorText);

            alert("Registration failed");

            return;

        }


        const registration = await response.json();


        console.log("Registration Success:", registration);



        // Get registration ID from backend response

        const registrationId =
            registration.id ||
            registration.registration_id ||
            registration._id;



        console.log("Registration ID:", registrationId);



        if (!registrationId) {

            alert("Registration ID missing from backend response");

            return;

        }



        // Generate QR Code

        const qrResponse = await fetch(

            `${API_URL}/registration/${registrationId}/generate-qr`,

            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                }

            }

        );



        if (!qrResponse.ok) {

            const qrError = await qrResponse.text();

            console.log("QR Error:", qrError);

            alert("QR generation failed");

            return;

        }



        const qrData = await qrResponse.json();


        console.log("QR Response:", qrData);



        // Show QR

        const qrImage = document.getElementById("qrImage");


        if (qrData.qr_code) {

            qrImage.src = qrData.qr_code;

            qrImage.style.display = "block";

        }

        else if (qrData.qr) {

            qrImage.src = qrData.qr;

            qrImage.style.display = "block";

        }

        else {

            console.log("QR Data:", qrData);

            alert("QR generated but QR image not received");

        }



    }

    catch(error) {

        console.error("Error:", error);

        alert("Registration failed");

    }

}