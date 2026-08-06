// Импортируем стили и аккордеон
import './style.css';
import './accordion';


// Находим чекбокс.
// Используем generic <HTMLInputElement>, чтобы TS знал, что у элемента есть свойство 'checked'
const check = document.querySelector<HTMLInputElement>('.check');

// 1. Проверяем сохраненную тему при загрузке страницы
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark'); // Включаем темный фон
    if (check) {
        check.checked = true; // Делаем чекбокс активным (галочка стоит)
    }
}

// 2. Вешаем слушатель на изменение состояния чекбокса
if (check) {
    check.addEventListener('change', () => {
        if (check.checked) {
            // Если галочка поставлена: добавляем класс темной темы и сохраняем выбор
            document.body.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
             // Если галочку убрали: удаляем класс темной темы и сохраняем выбор
            document.body.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    });
}
