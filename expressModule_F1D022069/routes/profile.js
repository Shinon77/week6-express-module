const express = require("express");
const router = express.Router();

const profiles = [
	{
		nim: "F1D022069",
		nama: "Muhammad Aryan Fathurrahman",
		jurusan: "Informatika",
		angkatan: 2022,
	},
	{
		nim: "F1D022101",
		nama: "Wayhuni Sulastri",
		jurusan: "Teknik Informatika",
		angkatan: 2022,
	},
	{
		nim: "F1D022073",
		nama: "Muhammad Hazim Maulana",
		jurusan: "Sistem Informasi",
		angkatan: 2022,
	},
];

router.get("/", (req, res) => {
	res.json(profiles);
});

router.get("/:nim", (req, res) => {
	const { nim } = req.params;

	if (/^\d+$/.test(nim)) {
		const idx = parseInt(nim, 10) - 1;
		if (idx >= 0 && idx < profiles.length) {
			return res.json(profiles[idx]);
		}
		return res.status(404).json({ message: "Profile tidak ditemukan" });
	}

	const found = profiles.find((p) => p.nim.toLowerCase() === nim.toLowerCase());
	if (!found)
		return res.status(404).json({ message: "Profile tidak ditemukan" });
	res.json(found);
});

module.exports = router;
