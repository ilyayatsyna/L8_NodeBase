import { fetchData } from './modules/fetcher.js';
import { sortStringsIgnoreSpaces } from './modules/sortStrings.js';
import myFS from './modules/myFS/index.js';

async function main() {
    // 1. Загружаем пользователей
    const result = await fetchData('https://jsonplaceholder.typicode.com/users');
    if (result.error) {
        console.error('Ошибка загрузки:', result.error);
        return;
    }

    // 2. Сортируем по именам (без пробелов)
    const names = result.data.map(user => user.name);
    const sortedNames = sortStringsIgnoreSpaces(names);
    console.log('Отсортированные имена:', sortedNames);

    // 3. Создаем структуру папок и файлов
    myFS.sync.createDir('users');

    // Подготавливаем данные для записи
    const namesContent = result.data.map(user => user.name).join('\n');
    const emailsContent = result.data.map(user => user.email).join('\n');

    // Записываем в файлы
    myFS.sync.writeFileSync('users/names.txt', namesContent);
    myFS.sync.writeFileSync('users/emails.txt', emailsContent);

    console.log('Данные успешно сохранены!');
}

main();