function selectChatUser() {
    console.log(document.getElementById("cmbUser").value);
    user = document.getElementById("cmbUser").value;

}

let user = 1;

console.log(document.getElementById("chat").value);

function addChat() {
    let msg = document.getElementById("chat").value;
    if (user == 1) {
        document.getElementById("myTextarea").append(msg + "\n");
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "contents": [
                {
                    "parts": [
                        {
                            "text": "Explain how AI works"
                        }
                    ]
                }
            ]
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=AIzaSyDImy8QgZwCKtLhtRgRib942j4fEh5lv-Y", requestOptions)
            .then((response) => response.json())
            .then((result) => {
                console.log(result.candidates[0].content.parts[0].text)
                document.getElementById("receiverTextarea").append(result.candidates[0].content.parts[0].text + "\n");
            })
            .catch((error) => console.error(error));
    }
}
console.log(cmbUser);


