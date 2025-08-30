const API_KEY = "AIzaSyDFBxSKIRflXisN7YsHrkIh1NLnlb2cHF0"; 

const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

// Function to add a new message to the chatbox
function addMessage(text, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", `${sender}-message`);
    messageDiv.textContent = text;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll to the bottom
}

// Function to send the question to the Gemini API
async function sendMessage(question) {
    addMessage(question, "user");
    userInput.value = ""; // Clear the input field

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: question
                    }]
                }]
            }),
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        const geminiAnswer = data.candidates[0].content.parts[0].text;
        addMessage(geminiAnswer, "gemini");

    } catch (error) {
        console.error("Error communicating with Gemini:", error);
        addMessage("Sorry, I'm unable to provide an answer right now. Please try again.", "gemini");
    }
}

// Event listener for form submission
chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const question = userInput.value.trim();
    if (question) {
        sendMessage(question);
    }
});