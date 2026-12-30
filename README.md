# HELLO Mini App — КТ МТУСИ

Неофициальный учебный информационный проект абитуриента. Не заменяет официальный сайт колледжа или приёмную комиссию. В приложении нет базы студентов, сбора персональных данных, оплаты, регистрации или собственного сервера. Telegram открывает статические HTML/CSS/JS как Mini App. Обычный бот HELLO CT MTUCI продолжает работать через Aimylogic.

## Бесплатное размещение

Публикация через GitHub Pages: Settings → Pages → Deploy from a branch → main / (root). Адрес после успешной публикации: https://overm1nor.github.io/hello-miniapp/. Не загружайте токен бота, конфигурацию Aimylogic или персональные данные.

## Подключение Telegram

1. Открыть официальный @BotFather в Telegram под аккаунтом владельца @helloctmtuci_bot.
2. Для кнопки в профиле: /mybots → @helloctmtuci_bot → Bot Settings → Configure Main Mini App (названия меню могут отличаться) → указать опубликованный HTTPS URL.
3. Если нужно открывать из чата: /setmenubutton → выбрать @helloctmtuci_bot → указать HTTPS URL → текст кнопки «Открыть HELLO».
4. Проверить на телефоне и в Telegram Desktop: открывается мини-приложение, обычный чат /start по-прежнему отвечает в Aimylogic. Токен бота для BotFather не требуется; webhook не меняется.

Ссылки на официальную документацию: https://core.telegram.org/bots/webapps , https://docs.github.com/pages/getting-started-with-github-pages/creating-a-github-pages-site .

## Локальная проверка

В обычном браузере интерфейс работает как статический сайт. Запустить `python -m http.server 8765 --bind 127.0.0.1` в каталоге и открыть http://127.0.0.1:8765/ . Для теста внутри Telegram необходим публичный HTTPS URL. Данные профориентации и чек-листа остаются на устройстве пользователя; Telegram SDK не используется для получения личности или токенов.
