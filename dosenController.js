const db = require("../models/db");

// GET semua dosen (dengan filter, sorting, pagination)
exports.getDosen = (req, res) => {
    let sql = "SELECT * FROM dosen";
    let params = [];
    let conditions = [];

    // FILTER
    if (req.query.gender) {
        conditions.push("gender = ?");
        params.push(req.query.gender);
    }

    if (req.query.prodi) {
        conditions.push("prodi = ?");
        params.push(req.query.prodi);
    }

    // Jika ada kondisi filter
    if (conditions.length > 0) {
        sql += " WHERE " + conditions.join(" AND ");
    }

    // SORTING
    if (req.query.sort) {
        const sort = req.query.sort.toLowerCase();
        if (sort === "asc") sql += " ORDER BY nama_dosen ASC";
        if (sort === "desc") sql += " ORDER BY nama_dosen DESC";
    }

    // PAGINATION
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    sql += " LIMIT ? OFFSET ?";
    params.push(limit, offset);

    // Eksekusi Query
    db.query(sql, params, (err, result) => {
        if (err) throw err;
        res.json({
            page: page,
            limit: limit,
            rows: result.length,
            data: result
        });
    });
};

// GET berdasarkan NIDN
exports.getDosenById = (req, res) => {
    const nidn = req.params.nidn;
    db.query("SELECT * FROM dosen WHERE nidn=?", [nidn], (err, result) => {
        if (err) throw err;
        res.json(result[0]);
    });
};

// POST tambah dosen
exports.addDosen = (req, res) => {
    const data = req.body;
    db.query("INSERT INTO dosen SET ?", data, (err) => {
        if (err) throw err;
        res.json({ message: "Data dosen berhasil ditambahkan" });
    });
};

// PUT update dosen
exports.updateDosen = (req, res) => {
    const nidn = req.params.nidn;
    const data = req.body;
    db.query("UPDATE dosen SET ? WHERE nidn=?", [data, nidn], (err) => {
        if (err) throw err;
        res.json({ message: "Data dosen berhasil diupdate" });
    });
};

// DELETE hapus dosen
exports.deleteDosen = (req, res) => {
    const nidn = req.params.nidn;
    db.query("DELETE FROM dosen WHERE nidn=?", [nidn], (err) => {
        if (err) throw err;
        res.json({ message: "Data dosen berhasil dihapus" });
    });
};
