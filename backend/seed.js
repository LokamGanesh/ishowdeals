const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Item = require('./models/Item');

dotenv.config();

mongoose.connect("mongodb://localhost:27017/ishowdeals", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(async () => {
    console.log('MongoDB connected for seeding');

    // Clear existing data
    await User.deleteMany({});
    await Item.deleteMany({});

    // Create Admin
    const hashedAdminPassword = await bcrypt.hash('admin123', 10);
    const admin = new User({
        username: 'admin',
        password: hashedAdminPassword,
        role: 'admin'
    });
    await admin.save();
    console.log('Admin user created (username: admin, password: admin123)');

    // Create User
    const hashedUserPassword = await bcrypt.hash('user123', 10);
    const user = new User({
        username: 'user',
        password: hashedUserPassword,
        role: 'user'
    });
    await user.save();
    console.log('Standard user created (username: user, password: user123)');

    // Create Items
    const items = [
        {
            title: 'Vintage Denim Jacket',
            category: 'Jackets',
            price: '$89.99',
            image: 'https://images.unsplash.com/photo-1576995853123-5a297f81885f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
        },
        {
            title: 'Classic White Tee',
            category: 'Shirts',
            price: '$29.99',
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
        },
        {
            title: 'Summer Floral Dress',
            category: 'Dresses',
            price: '$59.99',
            image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
        },
        {
            title: 'Urban Street Hoodie',
            category: 'Hoodies',
            price: '$75.00',
            image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
        }
    ];

    await Item.insertMany(items);
    console.log('Sample items seeded');

    mongoose.disconnect();
}).catch(err => {
    console.error(err);
    mongoose.disconnect();
});
