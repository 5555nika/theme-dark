import { describe, it, expect } from 'vitest';

describe('Тест переключателя темы', () => {
    it('переключает темную и светлую тему при клике на чекбокс', async () => {
        // 1. Создаем в виртуальном браузере ваш чекбокс
        document.body.innerHTML = '<input type="checkbox" class="check">';

        // 2. Загружаем ваш файл index.ts
        await import('./index');

        const check = document.querySelector<HTMLInputElement>('.check')!;

        // --- Включаем темную тему ---
        check.checked = true;
        check.dispatchEvent(new Event('change'));

        // Проверяем: класс добавился, тема сохранилась в localStorage
        expect(document.body.classList.contains('dark')).toBe(true);
        expect(localStorage.getItem('theme')).toBe('dark');

        // --- Снимаем галочку (возвращаем светлую тему) ---
        check.checked = false;
        check.dispatchEvent(new Event('change'));

        // Проверяем: класс убрался, сохранилось 'light'
        expect(document.body.classList.contains('dark')).toBe(false);
        expect(localStorage.getItem('theme')).toBe('light');
    });
});
