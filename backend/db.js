const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

async function setupDb() {
    return open({
        filename: path.join(__dirname, 'products.db'),
        driver: sqlite3.Database
    });
}

module.exports = { setupDb };
