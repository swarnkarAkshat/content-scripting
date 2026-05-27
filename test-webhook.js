fetch("https://n8n.ianman.com/webhook/contentscripting", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ topic: "React hooks", duration: "1 min" })
})
.then(r => r.text())
.then(t => console.log("Response:", t))
.catch(e => console.error(e));
