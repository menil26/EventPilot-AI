import os
import qrcode
from bson import ObjectId
from app.database import db


def generate_qr(data):

    folder = "qr_codes"

    if not os.path.exists(folder):
        os.makedirs(folder)

    file_path = os.path.join(folder, f"{data}.png")

    qr = qrcode.make(data)

    qr.save(file_path)

    print("QR Saved:", file_path)

    return file_path



def generate_registration_qr(registration_id):

    print("Received Registration ID:", registration_id)

    try:

        registration = db.registrations.find_one(
            {"_id": ObjectId(registration_id)}
        )

        print("Registration Data:", registration)


        if not registration:
            return {
                "message": "Registration not found"
            }


        # Generate QR
        qr_path = generate_qr(registration_id)


        # Update MongoDB
        db.registrations.update_one(
            {"_id": ObjectId(registration_id)},
            {
                "$set": {
                    "qr_code": qr_path
                }
            }
        )


        response = {
            "message": "QR Generated Successfully",
            "qr_url": f"/qr_codes/{registration_id}.png"
        }


        print("Response:", response)

        return response


    except Exception as e:

        print("QR Error:", str(e))

        return {
            "message": "QR Generation Failed",
            "error": str(e)
        }