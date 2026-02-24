const { setupDb } = require('./db');

const products = [
    {
        name: "Ethereal Gold Ring",
        price: 850,
        description: "A delicate 18k gold band featuring a minimalist design perfect for everyday elegance.",
        category: "Gold",
        type: "Rings",
        image_url: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
        stock_quantity: 15
    },
    {
        name: "Midnight Silver Necklace",
        price: 450,
        description: "Sterling silver pendant with a mysterious dark patina, capturing the essence of the night sky.",
        category: "Silver",
        type: "Necklaces",
        image_url: "https://images.unsplash.com/photo-1599643478518-a744c5b70446?auto=format&fit=crop&q=80&w=800",
        stock_quantity: 10
    },
    {
        name: "Starlight Diamond Studs",
        price: 1200,
        description: "Brilliant cut diamonds set in white gold, designed to catch even the faintest light.",
        category: "Diamond",
        type: "Earrings",
        image_url: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
        stock_quantity: 8
    },
    {
        name: "Royal Heritage Bracelet",
        price: 2100,
        description: "An intricate gold chain bracelet inspired by vintage royal designs.",
        category: "Gold",
        type: "Bracelets",
        image_url: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800",
        stock_quantity: 5
    },
    {
        name: "Lunar Silver Hoop",
        price: 320,
        description: "Smooth, polished silver hoops with a contemporary crescent shape.",
        category: "Silver",
        type: "Earrings",
        image_url: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&q=80&w=800",
        stock_quantity: 20
    },
    {
        name: "Celestial Diamond Ring",
        price: 3500,
        description: "A magnificent solitaire diamond ring that defines luxury and commitment.",
        category: "Diamond",
        type: "Rings",
        image_url: "https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&fit=crop&q=80&w=800",
        stock_quantity: 3
    },
    {
        name: "Aurelian Gold Choker",
        price: 1500,
        description: "Bold gold plates linked together to create a statement piece for any occasion.",
        category: "Gold",
        type: "Necklaces",
        image_url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce33e?auto=format&fit=crop&q=80&w=800",
        stock_quantity: 7
    },
    {
        name: "Ice Queen Diamond Bracelet",
        price: 4200,
        description: "Dozens of small diamonds woven into a flexible tennis bracelet.",
        category: "Diamond",
        type: "Bracelets",
        image_url: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800",
        stock_quantity: 4
    },
    {
        name: "Classic Silver Band",
        price: 150,
        description: "A clean, understated silver ring representing timeless simplicity.",
        category: "Silver",
        type: "Rings",
        image_url: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800",
        stock_quantity: 25
    },
    {
        name: "Golden Dew Pendant",
        price: 780,
        description: "A teardrop gold pendant hanging from a whisper-thin chain.",
        category: "Gold",
        type: "Necklaces",
        image_url: "https://images.unsplash.com/photo-1611085583191-a3b130a8b17e?auto=format&fit=crop&q=80&w=800",
        stock_quantity: 12
    },
    {
        name: "Diamond Rain Drops",
        price: 1850,
        description: "Elegantly elongated earrings with cascading diamonds.",
        category: "Diamond",
        type: "Earrings",
        image_url: "https://images.unsplash.com/photo-1630019019623-286a01497910?auto=format&fit=crop&q=80&w=800",
        stock_quantity: 6
    },
    {
        name: "Artisan Silver Cuff",
        price: 490,
        description: "Hand-hammered silver cuff that tells a story of craftsmanship.",
        category: "Silver",
        type: "Bracelets",
        image_url: "https://images.unsplash.com/photo-1611591437190-252554746f3d?auto=format&fit=crop&q=80&w=800",
        stock_quantity: 9
    }
];

async function seed() {
    const db = await setupDb();

    await db.exec(`
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            price REAL NOT NULL,
            description TEXT,
            category TEXT,
            type TEXT,
            image_url TEXT,
            stock_quantity INTEGER
        )
    `);

    // Clear existing data
    await db.run('DELETE FROM products');

    for (const product of products) {
        await db.run(
            'INSERT INTO products (name, price, description, category, type, image_url, stock_quantity) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [product.name, product.price, product.description, product.category, product.type, product.image_url, product.stock_quantity]
        );
    }

    console.log('Database seeded successfully!');
    process.exit(0);
}

seed().catch(err => {
    console.error('Seeding failed:', err);
    process.exit(1);
});
