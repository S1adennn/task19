// Пока нет обработчика на сервере, не отправляем адрес.
const form = document.querySelector('.subscription_form');
const statusMessage = form.querySelector('.subscription_status');

form.addEventListener('submit', function (event) {
    event.preventDefault();
    statusMessage.textContent = 'Рассылка пока не подключена. Адрес не отправлен.';
});

form.addEventListener('input', function () {
    statusMessage.textContent = '';
});
