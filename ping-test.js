// Simple ping test to MongoDB Atlas
const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGODB_URI;
console.log('Testing basic connection to MongoDB Atlas...');
console.log('URI:', uri);

const client = new MongoClient(uri, {
  serverSelectionTimeoutMS: 5000, // Shorter timeout
  connectTimeoutMS: 5000,
});

async function testConnection() {
  try {
    console.log('Attempting to connect...');
    await client.connect();
    console.log('✅ Successfully connected to MongoDB Atlas!');
    
    // Test basic operation
    const db = client.db('todoapp');
    const result = await db.admin().ping();
    console.log('✅ Ping successful:', result);
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.error('Error code:', error.code);
  } finally {
    await client.close();
    process.exit(0);
  }
}

testConnection();