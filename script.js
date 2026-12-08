
/*
Project Name: FitZone - Gym & Fitness Website
File Name: script.js
Purpose: This file handles JavaScript functionality,
including contact form submission and server communication.
*/


// Displays a message in the browser console to check whether JavaScript is working

console.log("FitZone JavaScript is working!");


// Selects the contact form using its HTML ID

const contactForm = document.getElementById("contactForm");


// Displays the contact form element in the browser console

console.log(contactForm);


// Checks whether the contact form exists on the current webpage

if (contactForm) {

    // Runs this function when the user submits the contact form

    contactForm.addEventListener("submit", async function(event) {

        // Prevents the form from refreshing the webpage after submission

        event.preventDefault();


        // Collects the user's information from the contact form

        const formData = {
            full_name: contactForm.elements["full_name"].value,
            email: contactForm.elements["email"].value,
            subject: contactForm.elements["subject"].value,
            message: contactForm.elements["message"].value
        };


        // Uses try-catch to handle possible server connection errors

        try {

            // Sends the contact form data to the server using a POST request

            const response = await fetch("http://127.0.0.1:5000/contact", {
                method: "POST",

                // Specifies that the submitted data is in JSON format

                headers: {
                    "Content-Type": "application/json"
                },

                // Converts the form data into JSON before sending it

                body: JSON.stringify(formData)
            });


            // Receives and converts the server response into JSON format

            const result = await response.json();


            // Checks whether the server successfully received the message

            if (response.ok) {

                // Displays a success message to the user

                alert("Thank you! Your message has been saved successfully.");

                // Clears all contact form fields after successful submission

                contactForm.reset();

            } else {

                // Displays an error message received from the server

                alert("Error: " + result.error);
            }


        } catch (error) {

            // Displays an alert if the browser cannot connect to the server

            alert("Unable to connect to the server. Please try again.");

            // Displays detailed error information in the browser console

            console.error(error);
        }
    });
}
