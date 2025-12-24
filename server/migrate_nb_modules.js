const mysql = require('mysql2/promise');
require('dotenv').config();

async function migrate() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        ssl: { rejectUnauthorized: false }
    });

    try {
        console.log("Ajout de la colonne nb_modules à la table formations...");

        // Vérifier si la colonne existe déjà
        const [columns] = await connection.execute(`
            SELECT COLUMN_NAME 
            FROM INFORMATION_SCHEMA.COLUMNS 
            WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'formations' AND COLUMN_NAME = 'nb_modules'
        `, [process.env.DB_NAME]);

        if (columns.length === 0) {
            await connection.execute("ALTER TABLE formations ADD COLUMN nb_modules INT DEFAULT 0;");
            console.log(" Colonne nb_modules ajoutée avec succès !");
        } else {
            console.log(" La colonne nb_modules existe déjà.");
        }

        // Mettre à jour le compteur de modules pour chaque formation
        console.log("Mise à jour du compteur de modules...");
        await connection.execute(`
            UPDATE formations f
            SET nb_modules = (
                SELECT COUNT(*) 
                FROM modules m 
                WHERE m.formation_id = f.id
            )
        `);
        console.log("Compteurs de modules mis à jour !");

    } catch (error) {
        console.error(" Erreur migration:", error.message);
    } finally {
        await connection.end();
    }
}

migrate();
