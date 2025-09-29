const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const profileRouter = require("./routes/profile");
const { penjumlahan } = require("./utils/math");

app.get("/", (req, res) => {
	res.send("F1D022069 - Muhammad Aryan Fathurrahman");
});

app.get("/hitung", (req, res) => {
	const a = Number(req.query.a ?? 15);
	const b = Number(req.query.b ?? 5);

	if (Number.isNaN(a) || Number.isNaN(b)) {
		return res.status(400).send("Parameter a dan b harus berupa angka");
	}

	const hasil = penjumlahan(a, b);
	res.send(`Hasil penjumlahan ${a} + ${b} = ${hasil}`);
});

app.use("/profile", profileRouter);

app.use((req, res) => {
	res.status(404).json({ message: "Not Found" });
});

app.listen(PORT, () => {
	console.log(`Server berjalan di http://localhost:${PORT}`);
});
