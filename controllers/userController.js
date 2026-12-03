import db from "../config/db.js";

export const profile = async (req, res) => {

    try {

        const [rows] = await db.query(
            "SELECT id, name, email, created_at FROM users WHERE id = ?",
            [req.user.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ user: rows[0] });

    } catch (error) {

        console.error(error);
        res.status(500).json({ message: "Server error" });

    }

};
