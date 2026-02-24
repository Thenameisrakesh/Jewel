const express = require('express');
const cors = require('cors');
const { setupDb } = require('./db');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let db;

(async () => {
    db = await setupDb();
})();

// Get all products
app.get('/api/products', async (req, res) => {
    try {
        const products = await db.all('SELECT * FROM products');
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

// Update cart/mock checkout
app.post('/api/cart', async (req, res) => {
    const { productId, purchaseType } = req.body;

    if (!productId || !purchaseType) {
        return res.status(400).json({ error: 'Missing productId or purchaseType' });
    }

    try {
        const product = await db.get('SELECT * FROM products WHERE id = ?', [productId]);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        // Mock response
        console.log(`Processing ${purchaseType} for product: ${product.name}`);
        res.json({
            success: true,
            message: `Added ${product.name} to cart as ${purchaseType}`,
            data: { productId, purchaseType, price: purchaseType === 'subscription' ? 50 : product.price }
        });
    } catch (err) {
        res.status(500).json({ error: 'Database error' });
    }
});

// Get single product (useful for product page)
app.get('/api/products/:id', async (req, res) => {
    try {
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

app.listen(PORT, () => {
    console.log(`Jewel Backend running at http://localhost:${PORT}`);
});
