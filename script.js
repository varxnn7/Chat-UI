const messageInput =
document.getElementById("messageInput");

const sendBtn =
document.getElementById("sendBtn");

const chatBox =
document.getElementById("chatBox");

function sendMessage()
{
    const message =
    messageInput.value.trim();

    if(message === "")
    {
        return;
    }

    const messageDiv =
    document.createElement("div");

    messageDiv.classList.add(
        "message",
        "sent"
    );

    messageDiv.innerText = message;

    chatBox.appendChild(messageDiv);

    messageInput.value = "";

    chatBox.scrollTop =
    chatBox.scrollHeight;

    setTimeout(() =>
    {
        const reply =
        document.createElement("div");

        reply.classList.add(
            "message",
            "received"
        );

        const replies =
        [
            "That's interesting! 😊",
            "Sounds good! 👍",
            "Great work! 🚀",
            "Nice! Keep it up 💯",
            "Okay! 😄",
            "I agree with you.",
            "Awesome project! 🔥"
        ];

        reply.innerText =
        replies[
            Math.floor(
                Math.random() * replies.length
            )
        ];

        chatBox.appendChild(reply);

        chatBox.scrollTop =
        chatBox.scrollHeight;

    },1000);
}

sendBtn.addEventListener(
    "click",
    sendMessage
);

messageInput.addEventListener(
    "keydown",
    function(event)
    {
        if(event.key === "Enter")
        {
            sendMessage();
        }
    }
);

document
.getElementById("emojiBtn")
.addEventListener("click",function()
{
    messageInput.value += "😊";
    messageInput.focus();
});

document
.getElementById("attachBtn")
.addEventListener("click",function()
{
    alert("Attachment feature is UI only.");
});