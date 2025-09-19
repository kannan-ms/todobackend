// Simple DNS test using Node.js
const dns = require('dns');

console.log('Testing DNS resolution with different methods...');

// Method 1: dns.lookup (what Node.js normally uses)
dns.lookup('kannan.qij5fmf.mongodb.net', (err, address, family) => {
  if (err) {
    console.log('❌ dns.lookup failed:', err.message);
  } else {
    console.log('✅ dns.lookup success:', address, 'IPv' + family);
  }
});

// Method 2: dns.resolve
dns.resolve('kannan.qij5fmf.mongodb.net', 'A', (err, addresses) => {
  if (err) {
    console.log('❌ dns.resolve failed:', err.message);
  } else {
    console.log('✅ dns.resolve success:', addresses);
  }
});

// Method 3: Test with different DNS servers
dns.setServers(['8.8.8.8', '8.8.4.4']);
console.log('Changed DNS servers to Google DNS');

setTimeout(() => {
  dns.lookup('kannan.qij5fmf.mongodb.net', (err, address, family) => {
    if (err) {
      console.log('❌ dns.lookup with Google DNS failed:', err.message);
    } else {
      console.log('✅ dns.lookup with Google DNS success:', address);
    }
    process.exit(0);
  });
}, 1000);