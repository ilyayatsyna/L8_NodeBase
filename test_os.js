const osModule = require('./os/index.js'); 
 
console.log('=== Тест отдельных функций ==='); 
osModule.getOSInfo(); 
osModule.checkFreeMemory(); 
 
console.log('=== Тест с проверкой прав ==='); 
osModule.getOSInfoIfAllowed(); 
