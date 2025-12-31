const syncFS = require('./fs_module/sync'); 
 
console.log('=== Тест синхронных функций ==='); 
syncFS.createDir(); 
syncFS.writeFileSync('test.txt', 'Hello 123 WORLD!'); 
console.log('Прочитано:', syncFS.readFileSync('test.txt')); 
syncFS.cleanFileNoiseSync('test.txt'); 
console.log('После очистки:', syncFS.readFileSync('test.txt')); 
syncFS.copyFileSync('test.txt', 'copy.txt'); 
console.log('=== Тест завершен ==='); 
