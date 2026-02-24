const express = require('express');
const serverless = require('serverless-http');
const cors = require('cors');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

let db;

async function setupDb() {
    // Path for Netlify Functions to find the DB in the repo
    // Usually, files in the function folder or repo root are accessible
    const dbPath = path.resolve(__dirname, '../../backend/products.db');
    return open({
        filename: dbPath,
        driver: sqlite3.Database
    });
}

const router = express.Router();

router.get('/products', async (req, res) => {
    try {
        if (!db) db = await setupDb();
        const products = await db.all('SELECT * FROM products');
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch products', details: err.message });
    }
});

router.get('/products/:id', async (req, res) => {
    try {
        if (!db) db = await setupDb();
        const product = await db.get('SELECT * FROM products WHERE id = ?', [req.params.id]);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ error: 'Product not found' });
        }
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch product' });
    }
});

router.post('/cart', async (req, res) => {
    const { productId, purchaseType } = req.body;
    if (!productId || !purchaseType) {
        return res.status(400).json({ error: 'Missing productId or purchaseType' });
    }
    try {
        if (!db) db = await setupDb();
        const product = await db.get('SELECT * FROM products WHERE id = ?', [productId]);
        if (!product) return res.status(404).json({ error: 'Product not found' });

        res.json({
            success: true,
            message: `Added ${product.name} to cart as ${purchaseType}`,
            data: { productId, purchaseType, price: purchaseType === 'subscription' ? 50 : product.price }
        });
    } catch (err) {
        res.status(500).json({ error: 'Database error' });
    }
});

app.use('/.netlify/functions/api', router);

module.exports.handler = serverless(app);
