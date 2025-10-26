const express = require("express");
const cors = require("cors");
const phones = require("./phones.json");
const app = express();
const port = 3173;

app.use(cors());

app.get("/", (req, res) => {
	res.send("change response data.");
});

app.get("/phones", (req, res) => {
	res.send(phones);
});

app.get("/phones/:id", (req, res) => {
	const id = Number(req.params.id);
	const phone = phones.find((phone) => phone.id === id) || {};
	res.send(phone);
});

app.listen(port, () => {
	console.log(`My first server is running on port ${port}`);
});
