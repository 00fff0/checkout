export default {
  checkout: {
    // 左侧面板
    payment: "Оплата:",
    convert_into: "Конвертировать в",
    security_info: "Ваш платёж защищён SSL-шифрованием",
    order_no: "№ заказа",
    powered_by: "Powered by",
    terms: "Условия",
    privacy: "Конфиденциальность",

    // 支付方式
    payment_methods: "Способы оплаты",

    // 银行卡信息
    bank_card_info: "Данные карты",
    card_number: "Номер карты",
    cvv: "CVV",
    cvv_tip: "CVV — это последние 3 цифры на обратной стороне вашей карты Visa, MasterCard или JCB.",
    what: "Что?",

    // 账单地址
    billing_address: "Платёжный адрес",
    first_name: "Имя",
    last_name: "Фамилия",
    country_or_region: "Страна или регион",
    street: "Улица",
    city_town: "Город",
    state_province: "Область/Регион",
    zip_code: "Почтовый индекс",
    email: "Эл. почта",
    phone: "Телефон",

    // USDT支付
    network: "Сеть",
    qr_code: "QR-код",
    payment_completed: "Оплата завершена",
    usdt_notice_1: "Пожалуйста, отправляйте USDT на этот адрес только через TRC20. Монеты, отправленные в неправильную сеть, скорее всего, будут потеряны навсегда.",
    usdt_notice_2: "После перевода средств в блокчейне может быть задержка в несколько минут.",
    usdt_notice_3: "Пожалуйста, переведите {amount} USDT на адрес в течение 30 минут",

    // SEPA/银行转账
    bank_details_title: "Используйте банковские реквизиты ниже для перевода",
    receiving_account: "Счёт получателя",
    additional_info: "Дополнительная информация",
    sepa_notice_1: "Убедитесь, что имя отправителя совпадает с вашим верифицированным KYC-именем.",
    sepa_notice_2: "Комиссия за перевод оплачивается отправителем. Заказ будет подтверждён на основании фактически полученной суммы.",
    sepa_notice_3: "Переводы обычно выполняются в течение 0-3 рабочих дней.",

    // 银行转账
    payment_account: "Платёжный счёт",
    bank_name: "Название банка",
    bank_account_number: "Номер банковского счёта",
    name: "Имя",
    transferred: "Переведено",
    bank_transfer_notice: "Используйте свой платёжный счёт для перевода денег на счёт получателя. Платформа не переводит деньги автоматически.",

    // PER Transfer
    per_transfer_info: "Информация о переводе PER",
    identification_type: "Тип документа",
    id_number: "Номер документа",

    // 按钮
    make_payment: "ОПЛАТИТЬ",
    processing: "Обработка...",

    // 提示信息
    payment_notice: "Из-за курса обмена валют сумма в выписке может немного отличаться от реальной цены.",
    copy_success: "Скопировано",

    // 验证错误
    first_name_empty: "Имя не может быть пустым",
    last_name_empty: "Фамилия не может быть пустой",
    first_name_invalid: "Имя не может содержать цифры или символ @",
    last_name_invalid: "Фамилия не может содержать цифры или символ @",
    email_empty: "Эл. почта не может быть пустой",
    email_invalid: "Введите действительный адрес эл. почты",
    phone_empty: "Телефон не может быть пустым",
    id_type_empty: "Выберите тип документа",
    id_number_empty: "Номер документа не может быть пустым",
    bank_name_required: "Введите название банка.",
    bank_account_required: "Введите номер банковского счёта.",
    name_required: "Введите имя.",
    verification_required: "Сначала пройдите верификацию.",
    payment_failed: "Оплата не удалась, попробуйте снова",
    payment_processing_failed: "Обработка платежа не удалась",
    google_pay_loading: "Google Pay ещё загружается, попробуйте позже",

    // 结果页面
    payment_successful: "Оплата успешна",
    payment_failed_result: "Оплата не удалась",
    payment_processing: "Обработка платежа...",
    confirm: "Подтвердить",
    transaction_completed: "Транзакция завершена",
    transaction_failed: "Транзакция не удалась",
    transaction_processing: "Обработка транзакции",
    not_paid_in_time: "Вы не оплатили в указанное время",
    transaction_confirm_time: "Транзакция будет подтверждена в течение 3 минут",
    view_on_browser: "Открыть в браузере",
    link_expired: "Извините, эта ссылка уже использована",

    // 错误页面
    return: "Назад",

    // 银行转账页面
    basic_information: "Основная информация",
    bank_country: "Страна банка",
    bank_account_currency: "Валюта счёта",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Ваши платёжные данные будут надёжно зашифрованы 128-битным VeriSign SSL.",

    // SEPA 银行转账标签
    receiver_name: "Имя получателя",
    iban: "IBAN",
    bic: "BIC",
    reference: "Назначение платежа",
    reference_tip: "(Убедитесь, что используете правильное назначение платежа, иначе перевод не будет выполнен.)",

    // 支付方式名称
    pay_bank_card: "Банковская карта",
    pay_alipay: "Alipay",
    pay_unionpay: "UnionPay",
    pay_wechat: "WeChat",
    pay_usdt: "USDT",
    pay_pix: "PIX",
    pay_gcash: "GCash",
    pay_sepa: "SEPA",
    pay_bpi: "BPI",
    pay_truemoney: "TrueMoney",
    pay_rabbit_line: "Rabbit-line Pay",
    pay_touch_n_go: "Touch n Go",
    pay_boost: "Boost",
    pay_dana: "DANA",
    pay_spei: "SPEI",
    pay_pse: "PSE",
    pay_per_transfer: "Перевод PER",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Удостоверение личности (CC)",
    id_type_ce: "Удостоверение иностранца (CE)",
    id_type_tin: "ИНН (TIN)",
    id_type_pas: "Паспорт (PAS)",
    id_type_par: "Свидетельство о выезде (PAR)",
    id_type_lmi: "Военный билет (LMI)",

    // 卡片验证消息
    card_number_empty: "Номер карты не может быть пустым",
    exp_date_empty: "Срок действия не может быть пустым",
    cvv_empty: "CVV не может быть пустым",
    country_empty: "Страна не может быть пустой",
    street_empty: "Улица не может быть пустой",
    city_empty: "Город не может быть пустым",
    state_empty: "Область не может быть пустой",
    zip_empty: "Почтовый индекс не может быть пустым",
    invalid_exp_date: "Неверный срок действия",
    invalid_cvv_format: "Неверный формат CVV",
    invalid_first_name_format: "Неверный формат имени",
    invalid_last_name_format: "Неверный формат фамилии",
    invalid_address_format: "Неверный формат адреса",
    invalid_email_format: "Неверный формат эл. почты",
    invalid_phone_format: "Номер телефона должен содержать 6-15 цифр",
    invalid_zip_format: "Неверный формат почтового индекса",
    invalid_city_format: "Неверный формат города",
    invalid_state_format: "Неверный формат области/региона",

    // VnBankTransfer 组件
    bank_list: "Список банков",
    more_banks: "Ещё банки",
    collapse_list: "Свернуть список",
    virtual_account: "Виртуальный счёт",

    // 组件适配通用
    loading: "Загрузка...",
    please_wait: "Пожалуйста, подождите",
    processing_request: "Обработка вашего запроса",
    success: "Успешно",
    failed: "Не удалось",
    error: "Ошибка",
    warning: "Предупреждение",
    info: "Информация",
    completed: "Завершено",
    pending: "Ожидание",
    cancelled: "Отменено",
    expired: "Истёк",
    timeout: "Время истекло",

    // 通用操作
    cancel: "Отмена",
    close: "Закрыть",
    save: "Сохранить",
    submit: "Отправить",
    delete: "Удалить",
    edit: "Редактировать",
    add: "Добавить",
    remove: "Удалить",
    search: "Поиск",
    filter: "Фильтр",
    sort: "Сортировка",
    refresh: "Обновить",
    retry: "Повторить",
    back: "Назад",
    next: "Далее",
    previous: "Назад",
    continue: "Продолжить",
    finish: "Завершить",
    skip: "Пропустить",

    // 通用提示
    required_field: "Это поле обязательно",
    invalid_input: "Неверный ввод",
    please_select: "Выберите",
    please_enter: "Введите",
    no_data: "Нет данных",
    no_results: "Нет результатов",
    operation_success: "Операция успешна",
    operation_failed: "Операция не удалась",
    save_success: "Сохранено",
    save_failed: "Ошибка сохранения",
    delete_success: "Удалено",
    delete_failed: "Ошибка удаления",
    update_success: "Обновлено",
    update_failed: "Ошибка обновления",

    // 确认对话框
    confirm_delete: "Вы уверены, что хотите удалить?",
    confirm_cancel: "Вы уверены, что хотите отменить?",
    confirm_submit: "Вы уверены, что хотите отправить?",
    cannot_undo: "Это действие нельзя отменить",

    // 时间相关
    today: "Сегодня",
    yesterday: "Вчера",
    tomorrow: "Завтра",
    this_week: "На этой неделе",
    this_month: "В этом месяце",
    last_week: "На прошлой неделе",
    last_month: "В прошлом месяце",

    // 数量单位
    total: "Итого",
    subtotal: "Подытог",
    amount: "Сумма",
    quantity: "Количество",
    price: "Цена",
    discount: "Скидка",
    tax: "Налог",
    fee: "Комиссия",

    // 网络相关
    network_error: "Ошибка сети",
    connection_failed: "Ошибка подключения",
    request_timeout: "Время запроса истекло",
    server_error: "Ошибка сервера",
    please_check_network: "Проверьте подключение к сети",

    // 表单验证
    too_short: "Слишком коротко",
    too_long: "Слишком длинно",
    invalid_format: "Неверный формат",
    must_be_number: "Должно быть числом",
    must_be_positive: "Должно быть положительным",
    out_of_range: "Вне диапазона",

    // 文件操作
    upload: "Загрузить",
    download: "Скачать",
    file: "Файл",
    image: "Изображение",
    document: "Документ",
    attachment: "Вложение",
    select_file: "Выбрать файл",
    file_too_large: "Файл слишком большой",
    invalid_file_type: "Неверный тип файла",
    upload_success: "Загрузка успешна",
    upload_failed: "Ошибка загрузки",

    // 分页
    page: "Страница",
    per_page: "На странице",
    first_page: "Первая страница",
    last_page: "Последняя страница",
    showing: "Показано",
    of: "из",
    items: "записей",

    // 状态标签
    active: "Активен",
    inactive: "Неактивен",
    enabled: "Включено",
    disabled: "Отключено",
    online: "В сети",
    offline: "Не в сети",
    available: "Доступно",
    unavailable: "Недоступно",
    in_stock: "В наличии",
    out_of_stock: "Нет в наличии",

    // 通知消息
    notification: "Уведомление",
    message: "Сообщение",
    alert: "Оповещение",
    reminder: "Напоминание",
    new_message: "Новое сообщение",
    no_notifications: "Нет уведомлений",
    mark_as_read: "Отметить как прочитанное",
    mark_all_read: "Отметить все как прочитанные",

    // 权限相关
    permission_denied: "Доступ запрещён",
    access_denied: "Доступ запрещён",
    unauthorized: "Не авторизован",
    forbidden: "Запрещено",
    not_found: "Не найдено",
    page_not_found: "Страница не найдена",

    // 数据操作
    view: "Просмотр",
    view_details: "Подробнее",
    show_more: "Показать больше",
    show_less: "Показать меньше",
    expand: "Развернуть",
    collapse: "Свернуть",
    select_all: "Выбрать все",
    deselect_all: "Снять выделение",
    clear: "Очистить",
    reset: "Сбросить",
    apply: "Применить",

    // 导出导入
    export: "Экспорт",
    import: "Импорт",
    export_csv: "Экспорт в CSV",
    export_excel: "Экспорт в Excel",
    export_pdf: "Экспорт в PDF",
    print: "Печать",

    // 其他常用
    yes: "Да",
    no: "Нет",
    ok: "ОК",
    done: "Готово",
    all: "Все",
    none: "Нет",
    other: "Другое",
    optional: "Необязательно",
    required: "Обязательно",
    default: "По умолчанию",
    custom: "Пользовательский",
    auto: "Авто",
    manual: "Вручную"
  }
}
