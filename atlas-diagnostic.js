require('dotenv').config();
const { MongoClient } = require('mongodb');
const mongoose = require('mongoose');

console.log('🔍 MongoDB Atlas Connection Diagnostics');
console.log('=====================================');

const uri = process.env.MONGODB_URI;
console.log('1. Connection String Check:');
console.log('   URI:', uri);
console.log('   Contains srv?', uri.includes('mongodb+srv'));
console.log('   Contains credentials?', uri.includes('todouser:kannan2004'));
console.log('');

// Extract components from URI
try {
  const url = new URL(uri.replace('mongodb+srv://', 'https://'));
  console.log('2. URI Components:');
  console.log('   Username:', url.username);
  console.log('   Password:', url.password ? '***masked***' : 'NOT FOUND');
  console.log('   Host:', url.hostname);
  console.log('   Database:', url.pathname.substring(1) || 'default');
  console.log('');
} catch (error) {
  console.log('❌ URI parsing failed:', error.message);
  console.log('');
}

// Test 1: Basic connection with short timeout
console.log('3. Testing Basic Connection (5 second timeout):');
const client = new MongoClient(uri, {
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 5000,
  socketTimeoutMS: 5000,
});

async function testBasicConnection() {
  try {
    await client.connect();
    console.log('   ✅ Basic connection successful!');
    
    // Test ping
    const result = await client.db('admin').command({ ping: 1 });
    console.log('   ✅ Ping successful:', result);
    
    await client.close();
    return true;
  } catch (error) {
    console.log('   ❌ Basic connection failed:', error.message);
    console.log('   Error code:', error.code);
    console.log('   Error codeName:', error.codeName);
    return false;
  }
}

// Test 2: Mongoose connection
console.log('');
console.log('4. Testing Mongoose Connection:');

async function testMongooseConnection() {
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
      socketTimeoutMS: 5000,
    });
    console.log('   ✅ Mongoose connection successful!');
    await mongoose.disconnect();
    return true;
  } catch (error) {
    console.log('   ❌ Mongoose connection failed:', error.message);
    console.log('   Error code:', error.code);
    return false;
  }
}

// Test 3: DNS resolution
async function testDNS() {
  console.log('');
  console.log('5. Testing DNS Resolution:');
  
  const dns = require('dns').promises;
  try {
    const hostname = 'kannan.qij5fmf.mongodb.net';
    const addresses = await dns.lookup(hostname);
    console.log('   ✅ DNS resolution successful:');
    console.log('   IP Address:', addresses.address);
    console.log('   Family:', addresses.family);
    return true;
  } catch (error) {
    console.log('   ❌ DNS resolution failed:', error.message);
    return false;
  }
}

// Run all tests
async function runAllTests() {
  console.log('Starting comprehensive MongoDB Atlas diagnostics...\n');
  
  const dnsResult = await testDNS();
  const basicResult = await testBasicConnection();
  const mongooseResult = await testMongooseConnection();
  
  console.log('\n📊 Test Results Summary:');
  console.log('========================');
  console.log('DNS Resolution:', dnsResult ? '✅ PASS' : '❌ FAIL');
  console.log('Basic Connection:', basicResult ? '✅ PASS' : '❌ FAIL');
  console.log('Mongoose Connection:', mongooseResult ? '✅ PASS' : '❌ FAIL');
  
  if (!dnsResult) {
    console.log('\n💡 DNS Issues - Possible Solutions:');
    console.log('   - Check your internet connection');
    console.log('   - Try changing DNS servers (8.8.8.8, 1.1.1.1)');
    console.log('   - Check firewall/antivirus settings');
  }
  
  if (!basicResult && !mongooseResult) {
    console.log('\n💡 Connection Issues - Possible Solutions:');
    console.log('   - Verify username/password in MongoDB Atlas');
    console.log('   - Check Network Access whitelist in Atlas');
    console.log('   - Verify cluster is running (not paused)');
    console.log('   - Try creating a new database user');
  }
  
  process.exit(0);
}

runAllTests().catch(console.error);