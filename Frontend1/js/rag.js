async function askRAG() {

    const question = document.getElementById("question").value;

    const response = await fetch(`${API_URL}/rag/ask`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            question: question
        })
    });

    const result = await response.json();

    document.getElementById("answer").innerText =
        JSON.stringify(result, null, 2);
}