const { MongoClient } = require('mongodb');
let client;
let database;

async function connectToDatabase() {
    if (database) {
        return database;
    }
    
    try {
        client = new MongoClient(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
        await client.connect();
        database = client.db('giftlink');
        console.log('Connected to MongoDB successfully');
        return database;
    } catch (error) {
        console.error('MongoDB connection error:', error);
        throw error;
    }
}

async function client_connect() {
    return await connectToDatabase();
}

module.exports = {
    connectToDatabase,
    client_connect
};
