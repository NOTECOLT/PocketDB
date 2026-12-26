let database = null;

/**
 * Loads the database if it does not already exist
 * @returns pocketdb database
 */
export function getDatabase() {
    if (database == null) {
        database = loadDatabase();
    }

    return database;
}

/**
 * Perform query on database object
 * @param {Object} db The database object
 * @param {String} query SQL query
 * @param {Array} params Used for prepared statements
 * @returns 
 */
export function query(db, query, params = []) {
    const stmt = db.prepare(query);

    try {
        // for prepared statements, it binds parameters to '?'
        stmt.bind(params);
        
        // loop through all the rows
        const rows = [];
        while (stmt.step()) { 
            // getAsObject returns the row as { column: value } (json) format
            rows.push(stmt.getAsObject());
        }

        console.log(`Loaded ${rows.length} rows.`);
        return rows;
    } finally {
        stmt.free();
    }
}

/**
 * Actually loads the database
 * @returns 
 */
async function loadDatabase() {
    const SQL = await initSqlJs({
        locateFile: _ => "https://cdn.jsdelivr.net/npm/sql.js@1.17.0/dist/sql-wasm.wasm"
    });

    const file = await fetch("./data/pocketdb.db");
    const buffer = await file.arrayBuffer();
    return new SQL.Database(new Uint8Array(buffer));
}