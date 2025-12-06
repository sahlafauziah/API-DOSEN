const express = require('express');
const router = express.Router();
const db = require('../models/db');

// GET semua dosen Menambahkan FILTER,  SORT, PAGINATION
router.get('/', (req, res) => {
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

    db.query(sql, params, (error, results) => {
        if (error) {
            console.error("Error fetching dosen:", error);
            res.status(500).json({ message: "Internal Server Error" });
        } else {
            res.json({
                page: page,
                limit: limit,
                total_data: results.length,
                data: results
            });
        }
    });
});

// GET BY NIDN
router.get('/:nidn', (req, res) => {
    const nidn = req.params.nidn;

    db.query("SELECT * FROM dosen WHERE nidn = ?", [nidn], (error, results) => {
        if (error) {
            console.error("Error fetching dosen:", error);
            res.status(500).json({ message: "Internal Server Error" });
        } else if (results.length === 0) {
            res.status(404).json({ message: "Dosen not found" });
        } else {
            res.json(results[0]);
        }
    });
});

// POST
router.post('/', (req, res) => {
    const { nidn, nama_dosen, gender, prodi, email } = req.body;

    const sql = "INSERT INTO dosen (nidn, nama_dosen, gender, prodi, email) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [nidn, nama_dosen, gender, prodi, email], (error) => {
        if (error) {
            console.error("Error inserting dosen:", error);
            res.status(500).json({ message: "Internal Server Error" });
        } else {
            res.json({ message: "Dosen added successfully" });
        }
    });
});

// PUT
router.put('/:nidn', (req, res) => {
    const nidn = req.params.nidn;
    const { nama_dosen, gender, prodi, email } = req.body;

    const sql = "UPDATE dosen SET nama_dosen = ?, gender = ?, prodi = ?, email = ? WHERE nidn = ?";

    db.query(sql, [nama_dosen, gender, prodi, email, nidn], (error) => {
        if (error) {
            console.error("Error updating dosen:", error);
            res.status(500).json({ message: "Internal Server Error" });
        } else {
            res.json({ message: "Dosen updated successfully" });
        }
    });
});

// DELETE
router.delete('/:nidn', (req, res) => {
    const nidn = req.params.nidn;

    db.query("DELETE FROM dosen WHERE nidn = ?", [nidn], (error, result) => {
        if (error) {
            console.error("Error deleting dosen:", error);
            res.status(500).json({ message: "Internal Server Error" });
        } else if (result.affectedRows === 0) {
            res.status(404).json({ message: "Dosen not found" });
        } else {
            res.json({ message: "Dosen deleted successfully" });
        }
    });
});

module.exports = router;
