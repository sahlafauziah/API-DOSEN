const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

const dosen = require("./controllers/dosenController");

app.get("/dosen", dosen.getDosen);
app.get("/dosen/:nidn", dosen.getDosenById);
app.post("/dosen", dosen.addDosen);
app.put("/dosen/:nidn", dosen.updateDosen);
app.delete("/dosen/:nidn", dosen.deleteDosen);

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});
