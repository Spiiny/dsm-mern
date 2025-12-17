
import fetch from 'node-fetch';

const registerStudent = async () => {
    const user = {
        name: "Test Student " + Date.now(),
        email: "test" + Date.now() + "@example.com",
        password: "password123",
        role: "student",
        interestedStyles: ["Salsa", "Hip-Hop"]
    };

    try {
        const response = await fetch('http://localhost:5003/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user)
        });

        const data = await response.json();

        console.log("Registration Response:", JSON.stringify(data, null, 2));

        if (data.interestedStyles && data.interestedStyles.includes("Salsa")) {
            console.log("\nSUCCESS: Dance types (interestedStyles) were saved correctly!");
        } else {
            console.log("\nFAILURE: Dance types were NOT saved.");
        }

    } catch (error) {
        console.error("Error:", error);
    }
};

registerStudent();
