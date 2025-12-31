const bcrypt = require('bcryptjs');

const passwords = [];
for (let i = 0; i < 13; i++) {
    passwords.push('MySuperPassword' + i);
}

const saltRounds = 10;

console.log('=== Тест хэширования с bcryptjs ===');
console.log('Хэширование ' + passwords.length + ' паролей...');
const startTime = Date.now();

// Синхронное хэширование для демонстрации
passwords.forEach((password, index) => {
    const hashStart = Date.now();
    const hash = bcrypt.hashSync(password, saltRounds);
    const hashTime = Date.now() - hashStart;
    console.log('Пароль ' + index + ': ' + hashTime + 'мс');
});

const totalTime = Date.now() - startTime;
console.log('\n=== Итог ===');
console.log('Общее время: ' + totalTime + 'мс');
console.log('Среднее время: ' + (totalTime / passwords.length).toFixed(2) + 'мс');

console.log('\n=== Выводы ===');
console.log('1. Вступ намеренно медленный для защиты от перебора');
console.log('2. SaltRounds=10 означает 2^10=1024 итераций алгоритма');
console.log('3. Вступ на работает полностью на JavaScript');
console.log('4. Подходит для Windows без установки дополнительных инструментов');