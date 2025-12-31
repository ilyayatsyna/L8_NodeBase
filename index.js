// Lab 8: Node.js Basics 
require('dotenv/config'); 
 
console.log('=== Data from .env ==='); 
console.log('Name:', process.env.FIRST_NAME); 
console.log('Last Name:', process.env.LAST_NAME); 
console.log('Group:', process.env.GROUP); 
console.log('List Number:', process.env.LIST_NUMBER); 
console.log('Mode:', process.env.MODE); 
 
// Test OS module 
const osModule = require('./os/index.js'); 
osModule.getOSInfoIfAllowed(); 
