export default {
  checkout: {
    // 左侧面板
    payment: "Оплата:",
    convert_into: "Конвертувати в",
    security_info: "Ваш платіж захищено SSL-шифруванням",
    order_no: "№ замовлення",
    powered_by: "Powered by",
    terms: "Умови",
    privacy: "Конфіденційність",

    // 支付方式
    payment_methods: "Способи оплати",

    // 银行卡信息
    bank_card_info: "Дані картки",
    card_number: "Номер картки",
    cvv: "CVV",
    cvv_tip: "CVV — це останні 3 цифри на зворотному боці вашої картки Visa, MasterCard або JCB.",
    what: "Що?",

    // 账单地址
    billing_address: "Платіжна адреса",
    first_name: "Ім'я",
    last_name: "Прізвище",
    country_or_region: "Країна або регіон",
    street: "Вулиця",
    city_town: "Місто",
    state_province: "Область",
    zip_code: "Поштовий індекс",
    email: "Ел. пошта",
    phone: "Телефон",

    // USDT支付
    network: "Мережа",
    qr_code: "QR-код",
    payment_completed: "Оплату завершено",
    usdt_notice_1: "Будь ласка, надсилайте USDT на цю адресу лише через TRC20. Монети, надіслані в неправильну мережу, ймовірно, будуть втрачені назавжди.",
    usdt_notice_2: "Після переказу коштів у блокчейні може бути затримка в кілька хвилин.",
    usdt_notice_3: "Будь ласка, переведіть {amount} USDT на адресу протягом 30 хвилин",

    // SEPA/银行转账
    bank_details_title: "Використовуйте банківські реквізити нижче для переказу",
    receiving_account: "Рахунок одержувача",
    additional_info: "Додаткова інформація",
    sepa_notice_1: "Переконайтеся, що ім'я відправника збігається з вашим підтвердженим KYC-ім'ям.",
    sepa_notice_2: "Комісія за переказ сплачується відправником. Замовлення буде підтверджено на основі фактично отриманої суми.",
    sepa_notice_3: "Перекази зазвичай виконуються протягом 0-3 робочих днів.",

    // 银行转账
    payment_account: "Платіжний рахунок",
    bank_name: "Назва банку",
    bank_account_number: "Номер банківського рахунку",
    name: "Ім'я",
    transferred: "Переведено",
    bank_transfer_notice: "Використовуйте свій платіжний рахунок для переказу грошей на рахунок одержувача. Платформа не переказує гроші автоматично.",

    // PER Transfer
    per_transfer_info: "Інформація про переказ PER",
    identification_type: "Тип документа",
    id_number: "Номер документа",

    // 按钮
    make_payment: "СПЛАТИТИ",
    processing: "Обробка...",

    // 提示信息
    payment_notice: "Через обмінний курс сума у виписці може дещо відрізнятися від реальної ціни.",
    copy_success: "Скопійовано",

    // 验证错误
    first_name_empty: "Ім'я не може бути порожнім",
    last_name_empty: "Прізвище не може бути порожнім",
    first_name_invalid: "Ім'я не може містити цифри або символ @",
    last_name_invalid: "Прізвище не може містити цифри або символ @",
    email_empty: "Ел. пошта не може бути порожньою",
    email_invalid: "Введіть дійсну адресу ел. пошти",
    phone_empty: "Телефон не може бути порожнім",
    id_type_empty: "Виберіть тип документа",
    id_number_empty: "Номер документа не може бути порожнім",
    bank_name_required: "Введіть назву банку.",
    bank_account_required: "Введіть номер банківського рахунку.",
    name_required: "Введіть ім'я.",
    verification_required: "Спочатку пройдіть верифікацію.",
    payment_failed: "Оплата не вдалася, спробуйте знову",
    payment_processing_failed: "Обробка платежу не вдалася",
    google_pay_loading: "Google Pay ще завантажується, спробуйте пізніше",

    // 结果页面
    payment_successful: "Оплата успішна",
    payment_failed_result: "Оплата не вдалася",
    payment_processing: "Обробка платежу...",
    confirm: "Підтвердити",
    transaction_completed: "Транзакцію завершено",
    transaction_failed: "Транзакція не вдалася",
    transaction_processing: "Обробка транзакції",
    not_paid_in_time: "Ви не сплатили у вказаний час",
    transaction_confirm_time: "Транзакція буде підтверджена протягом 3 хвилин",
    view_on_browser: "Відкрити в браузері",
    link_expired: "Вибачте, це посилання вже використано",

    // 错误页面
    return: "Назад",

    // 银行转账页面
    basic_information: "Основна інформація",
    bank_country: "Країна банку",
    bank_account_currency: "Валюта рахунку",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Ваші платіжні дані будуть надійно зашифровані 128-бітним VeriSign SSL.",

    // SEPA 银行转账标签
    receiver_name: "Ім'я одержувача",
    iban: "IBAN",
    bic: "BIC",
    reference: "Призначення платежу",
    reference_tip: "(Переконайтеся, що використовуєте правильне призначення платежу, інакше переказ не буде виконано.)",

    // 支付方式名称
    pay_bank_card: "Банківська картка",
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
    pay_per_transfer: "Переказ PER",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Посвідчення особи (CC)",
    id_type_ce: "Посвідчення іноземця (CE)",
    id_type_tin: "ІПН (TIN)",
    id_type_pas: "Паспорт (PAS)",
    id_type_par: "Свідоцтво про виїзд (PAR)",
    id_type_lmi: "Військовий квиток (LMI)",

    // 卡片验证消息
    card_number_empty: "Номер картки не може бути порожнім",
    exp_date_empty: "Термін дії не може бути порожнім",
    cvv_empty: "CVV не може бути порожнім",
    country_empty: "Країна не може бути порожньою",
    street_empty: "Вулиця не може бути порожньою",
    city_empty: "Місто не може бути порожнім",
    state_empty: "Область не може бути порожньою",
    zip_empty: "Поштовий індекс не може бути порожнім",
    invalid_exp_date: "Невірний термін дії",
    invalid_cvv_format: "Невірний формат CVV",
    invalid_first_name_format: "Невірний формат імені",
    invalid_last_name_format: "Невірний формат прізвища",
    invalid_address_format: "Невірний формат адреси",
    invalid_email_format: "Невірний формат ел. пошти",
    invalid_phone_format: "Номер телефону повинен містити 6-15 цифр",
    invalid_zip_format: "Невірний формат поштового індексу",
    invalid_city_format: "Невірний формат міста",
    invalid_state_format: "Невірний формат області",

    // VnBankTransfer 组件
    bank_list: "Список банків",
    more_banks: "Ще банки",
    collapse_list: "Згорнути список",
    virtual_account: "Віртуальний рахунок",

    // 组件适配通用
    loading: "Завантаження...",
    please_wait: "Будь ласка, зачекайте",
    processing_request: "Обробка вашого запиту",
    success: "Успішно",
    failed: "Не вдалося",
    error: "Помилка",
    warning: "Попередження",
    info: "Інформація",
    completed: "Завершено",
    pending: "Очікування",
    cancelled: "Скасовано",
    expired: "Закінчився",
    timeout: "Час вийшов",

    // 通用操作
    cancel: "Скасувати",
    close: "Закрити",
    save: "Зберегти",
    submit: "Надіслати",
    delete: "Видалити",
    edit: "Редагувати",
    add: "Додати",
    remove: "Видалити",
    search: "Пошук",
    filter: "Фільтр",
    sort: "Сортування",
    refresh: "Оновити",
    retry: "Повторити",
    back: "Назад",
    next: "Далі",
    previous: "Назад",
    continue: "Продовжити",
    finish: "Завершити",
    skip: "Пропустити",

    // 通用提示
    required_field: "Це поле обов'язкове",
    invalid_input: "Невірний ввід",
    please_select: "Виберіть",
    please_enter: "Введіть",
    no_data: "Немає даних",
    no_results: "Немає результатів",
    operation_success: "Операція успішна",
    operation_failed: "Операція не вдалася",
    save_success: "Збережено",
    save_failed: "Помилка збереження",
    delete_success: "Видалено",
    delete_failed: "Помилка видалення",
    update_success: "Оновлено",
    update_failed: "Помилка оновлення",

    // 确认对话框
    confirm_delete: "Ви впевнені, що хочете видалити?",
    confirm_cancel: "Ви впевнені, що хочете скасувати?",
    confirm_submit: "Ви впевнені, що хочете надіслати?",
    cannot_undo: "Цю дію неможливо скасувати",

    // 时间相关
    today: "Сьогодні",
    yesterday: "Вчора",
    tomorrow: "Завтра",
    this_week: "Цього тижня",
    this_month: "Цього місяця",
    last_week: "Минулого тижня",
    last_month: "Минулого місяця",

    // 数量单位
    total: "Всього",
    subtotal: "Проміжний підсумок",
    amount: "Сума",
    quantity: "Кількість",
    price: "Ціна",
    discount: "Знижка",
    tax: "Податок",
    fee: "Комісія",

    // 网络相关
    network_error: "Помилка мережі",
    connection_failed: "Помилка з'єднання",
    request_timeout: "Час запиту вийшов",
    server_error: "Помилка сервера",
    please_check_network: "Перевірте підключення до мережі",

    // 表单验证
    too_short: "Занадто коротко",
    too_long: "Занадто довго",
    invalid_format: "Невірний формат",
    must_be_number: "Повинно бути числом",
    must_be_positive: "Повинно бути додатним",
    out_of_range: "Поза діапазоном",

    // 文件操作
    upload: "Завантажити",
    download: "Скачати",
    file: "Файл",
    image: "Зображення",
    document: "Документ",
    attachment: "Вкладення",
    select_file: "Вибрати файл",
    file_too_large: "Файл занадто великий",
    invalid_file_type: "Невірний тип файлу",
    upload_success: "Завантаження успішне",
    upload_failed: "Помилка завантаження",

    // 分页
    page: "Сторінка",
    per_page: "На сторінці",
    first_page: "Перша сторінка",
    last_page: "Остання сторінка",
    showing: "Показано",
    of: "з",
    items: "записів",

    // 状态标签
    active: "Активний",
    inactive: "Неактивний",
    enabled: "Увімкнено",
    disabled: "Вимкнено",
    online: "В мережі",
    offline: "Не в мережі",
    available: "Доступно",
    unavailable: "Недоступно",
    in_stock: "В наявності",
    out_of_stock: "Немає в наявності",

    // 通知消息
    notification: "Сповіщення",
    message: "Повідомлення",
    alert: "Оповіщення",
    reminder: "Нагадування",
    new_message: "Нове повідомлення",
    no_notifications: "Немає сповіщень",
    mark_as_read: "Позначити як прочитане",
    mark_all_read: "Позначити всі як прочитані",

    // 权限相关
    permission_denied: "Доступ заборонено",
    access_denied: "Доступ заборонено",
    unauthorized: "Не авторизовано",
    forbidden: "Заборонено",
    not_found: "Не знайдено",
    page_not_found: "Сторінку не знайдено",

    // 数据操作
    view: "Переглянути",
    view_details: "Детальніше",
    show_more: "Показати більше",
    show_less: "Показати менше",
    expand: "Розгорнути",
    collapse: "Згорнути",
    select_all: "Вибрати все",
    deselect_all: "Зняти виділення",
    clear: "Очистити",
    reset: "Скинути",
    apply: "Застосувати",

    // 导出导入
    export: "Експорт",
    import: "Імпорт",
    export_csv: "Експорт у CSV",
    export_excel: "Експорт в Excel",
    export_pdf: "Експорт у PDF",
    print: "Друк",

    // 其他常用
    yes: "Так",
    no: "Ні",
    ok: "ОК",
    done: "Готово",
    all: "Всі",
    none: "Немає",
    other: "Інше",
    optional: "Необов'язково",
    required: "Обов'язково",
    default: "За замовчуванням",
    custom: "Користувацький",
    auto: "Авто",
    manual: "Вручну"
  }
}
