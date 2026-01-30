export default {
  checkout: {
    // 左侧面板
    payment: "Плащане:",
    convert_into: "Конвертиране в",
    security_info: "Плащането ви е защитено с SSL криптиране",
    order_no: "№ на поръчка",
    powered_by: "Powered by",
    terms: "Условия",
    privacy: "Поверителност",

    // 支付方式
    payment_methods: "Методи на плащане",

    // 银行卡信息
    bank_card_info: "Информация за карта",
    card_number: "Номер на карта",
    cvv: "CVV",
    cvv_tip: "CVV са последните 3 цифри на гърба на вашата Visa, MasterCard или JCB карта.",
    what: "Какво?",

    // 账单地址
    billing_address: "Адрес за фактуриране",
    first_name: "Име",
    last_name: "Фамилия",
    country_or_region: "Държава или регион",
    street: "Улица",
    city_town: "Град",
    state_province: "Област",
    zip_code: "Пощенски код",
    email: "Имейл",
    phone: "Телефон",

    // USDT支付
    network: "Мрежа",
    qr_code: "QR код",
    payment_completed: "Плащането е завършено",
    usdt_notice_1: "Моля, изпращайте USDT само на този адрес чрез TRC20. Монетите, изпратени до грешна мрежа, вероятно ще бъдат загубени завинаги.",
    usdt_notice_2: "Може да има забавяне от няколко минути след прехвърлянето на средства в блокчейна.",
    usdt_notice_3: "Моля, прехвърлете {amount} USDT на адреса в рамките на 30 минути",

    // SEPA/银行转账
    bank_details_title: "Използвайте банковите данни по-долу, за да извършите превода",
    receiving_account: "Получаваща сметка",
    additional_info: "Допълнителна информация",
    sepa_notice_1: "Уверете се, че името на подателя съвпада с вашето верифицирано KYC име.",
    sepa_notice_2: "Таксите за превод са за сметка на подателя. Поръчката ще бъде потвърдена въз основа на действително получената сума.",
    sepa_notice_3: "Преводите обикновено се извършват в рамките на 0-3 работни дни.",

    // 银行转账
    payment_account: "Платежна сметка",
    bank_name: "Име на банка",
    bank_account_number: "Номер на банкова сметка",
    name: "Име",
    transferred: "Преведено",
    bank_transfer_notice: "Моля, използвайте вашата платежна сметка, за да прехвърлите парите към получаващата сметка. Парите не се прехвърлят автоматично от платформата.",

    // PER Transfer
    per_transfer_info: "Информация за PER превод",
    identification_type: "Тип документ за самоличност",
    id_number: "Идентификационен номер",

    // 按钮
    make_payment: "ИЗВЪРШИ ПЛАЩАНЕ",
    processing: "Обработва се...",

    // 提示信息
    payment_notice: "Поради валутния курс сумата, показана на вашето извлечение, може леко да се различава от реалната цена.",
    copy_success: "Копирано успешно",

    // 验证错误
    first_name_empty: "Името не може да бъде празно",
    last_name_empty: "Фамилията не може да бъде празна",
    first_name_invalid: "Името не може да съдържа цифри или символа @",
    last_name_invalid: "Фамилията не може да съдържа цифри или символа @",
    email_empty: "Имейлът не може да бъде празен",
    email_invalid: "Моля, въведете валиден имейл адрес",
    phone_empty: "Телефонът не може да бъде празен",
    id_type_empty: "Моля, изберете тип документ за самоличност",
    id_number_empty: "Идентификационният номер не може да бъде празен",
    bank_name_required: "Моля, въведете име на банка.",
    bank_account_required: "Моля, въведете номер на банкова сметка.",
    name_required: "Моля, въведете име.",
    verification_required: "Моля, първо завършете верификацията.",
    payment_failed: "Плащането не бе успешно, моля опитайте отново",
    payment_processing_failed: "Обработката на плащането не бе успешна",
    google_pay_loading: "Google Pay все още се зарежда, моля опитайте по-късно",

    // 结果页面
    payment_successful: "Успешно плащане",
    payment_failed_result: "Неуспешно плащане",
    payment_processing: "Плащането се обработва...",
    confirm: "Потвърди",
    transaction_completed: "Транзакцията е завършена",
    transaction_failed: "Транзакцията е неуспешна",
    transaction_processing: "Транзакцията се обработва",
    not_paid_in_time: "Не сте платили в определеното време",
    transaction_confirm_time: "Очаква се транзакцията да бъде потвърдена в рамките на 3 минути",
    view_on_browser: "Преглед в браузър",
    link_expired: "Съжаляваме, този линк вече е използван",

    // 错误页面
    return: "Назад",

    // 银行转账页面
    basic_information: "Основна информация",
    bank_country: "Държава на банката",
    bank_account_currency: "Валута на сметката",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Данните за плащане ще бъдат криптирани сигурно с 128-битов VeriSign SSL.",

    // SEPA 银行转账标签
    receiver_name: "Име на получател",
    iban: "IBAN",
    bic: "BIC",
    reference: "Основание",
    reference_tip: "(Моля, уверете се, че използвате правилния код за основание при превода, в противен случай преводът ще бъде неуспешен.)",

    // 支付方式名称
    pay_bank_card: "Банкова карта",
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
    pay_per_transfer: "PER превод",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Лична карта (CC)",
    id_type_ce: "Карта на чужденец (CE)",
    id_type_tin: "Данъчен идентификационен номер (TIN)",
    id_type_pas: "Паспорт (PAS)",
    id_type_par: "Удостоверение за напускане (PAR)",
    id_type_lmi: "Военна карта (LMI)",

    // 卡片验证消息
    card_number_empty: "Номерът на картата не може да бъде празен",
    exp_date_empty: "Датата на валидност не може да бъде празна",
    cvv_empty: "CVV не може да бъде празно",
    country_empty: "Държавата не може да бъде празна",
    street_empty: "Улицата не може да бъде празна",
    city_empty: "Градът не може да бъде празен",
    state_empty: "Областта не може да бъде празна",
    zip_empty: "Пощенският код не може да бъде празен",
    invalid_exp_date: "Невалидна дата на валидност",
    invalid_cvv_format: "Невалиден CVV формат",
    invalid_first_name_format: "Невалиден формат на име",
    invalid_last_name_format: "Невалиден формат на фамилия",
    invalid_address_format: "Невалиден формат на адрес",
    invalid_email_format: "Невалиден формат на имейл",
    invalid_phone_format: "Телефонният номер трябва да бъде от 6 до 15 цифри",
    invalid_zip_format: "Невалиден формат на пощенски код",
    invalid_city_format: "Невалиден формат на град",
    invalid_state_format: "Невалиден формат на област",

    // VnBankTransfer 组件
    bank_list: "Списък с банки",
    more_banks: "Още банки",
    collapse_list: "Свиване на списъка",
    virtual_account: "Виртуална сметка",

    // 组件适配通用
    loading: "Зареждане...",
    please_wait: "Моля, изчакайте",
    processing_request: "Обработване на заявката",
    success: "Успех",
    failed: "Неуспешно",
    error: "Грешка",
    warning: "Предупреждение",
    info: "Информация",
    completed: "Завършено",
    pending: "В изчакване",
    cancelled: "Отменено",
    expired: "Изтекло",
    timeout: "Време за изчакване",

    // 通用操作
    cancel: "Отказ",
    close: "Затвори",
    save: "Запази",
    submit: "Изпрати",
    delete: "Изтрий",
    edit: "Редактирай",
    add: "Добави",
    remove: "Премахни",
    search: "Търси",
    filter: "Филтрирай",
    sort: "Сортирай",
    refresh: "Обнови",
    retry: "Опитай отново",
    back: "Назад",
    next: "Напред",
    previous: "Предишен",
    continue: "Продължи",
    finish: "Завърши",
    skip: "Пропусни",

    // 通用提示
    required_field: "Това поле е задължително",
    invalid_input: "Невалиден вход",
    please_select: "Моля, изберете",
    please_enter: "Моля, въведете",
    no_data: "Няма налични данни",
    no_results: "Няма намерени резултати",
    operation_success: "Успешна операция",
    operation_failed: "Неуспешна операция",
    save_success: "Успешно запазено",
    save_failed: "Неуспешно запазване",
    delete_success: "Успешно изтрито",
    delete_failed: "Неуспешно изтриване",
    update_success: "Успешно актуализирано",
    update_failed: "Неуспешна актуализация",

    // 确认对话框
    confirm_delete: "Сигурни ли сте, че искате да изтриете?",
    confirm_cancel: "Сигурни ли сте, че искате да отмените?",
    confirm_submit: "Сигурни ли сте, че искате да изпратите?",
    cannot_undo: "Това действие не може да бъде отменено",

    // 时间相关
    today: "Днес",
    yesterday: "Вчера",
    tomorrow: "Утре",
    this_week: "Тази седмица",
    this_month: "Този месец",
    last_week: "Миналата седмица",
    last_month: "Миналия месец",

    // 数量单位
    total: "Общо",
    subtotal: "Междинна сума",
    amount: "Сума",
    quantity: "Количество",
    price: "Цена",
    discount: "Отстъпка",
    tax: "Данък",
    fee: "Такса",

    // 网络相关
    network_error: "Мрежова грешка",
    connection_failed: "Неуспешна връзка",
    request_timeout: "Време за изчакване на заявката",
    server_error: "Грешка на сървъра",
    please_check_network: "Моля, проверете мрежовата си връзка",

    // 表单验证
    too_short: "Твърде кратко",
    too_long: "Твърде дълго",
    invalid_format: "Невалиден формат",
    must_be_number: "Трябва да бъде число",
    must_be_positive: "Трябва да бъде положително",
    out_of_range: "Извън обхват",

    // 文件操作
    upload: "Качване",
    download: "Изтегляне",
    file: "Файл",
    image: "Изображение",
    document: "Документ",
    attachment: "Прикачен файл",
    select_file: "Избери файл",
    file_too_large: "Файлът е твърде голям",
    invalid_file_type: "Невалиден тип файл",
    upload_success: "Успешно качване",
    upload_failed: "Неуспешно качване",

    // 分页
    page: "Страница",
    per_page: "На страница",
    first_page: "Първа страница",
    last_page: "Последна страница",
    showing: "Показване",
    of: "от",
    items: "елемента",

    // 状态标签
    active: "Активен",
    inactive: "Неактивен",
    enabled: "Включено",
    disabled: "Изключено",
    online: "Онлайн",
    offline: "Офлайн",
    available: "Наличен",
    unavailable: "Недостъпен",
    in_stock: "В наличност",
    out_of_stock: "Изчерпан",

    // 通知消息
    notification: "Известие",
    message: "Съобщение",
    alert: "Сигнал",
    reminder: "Напомняне",
    new_message: "Ново съобщение",
    no_notifications: "Няма известия",
    mark_as_read: "Маркирай като прочетено",
    mark_all_read: "Маркирай всички като прочетени",

    // 权限相关
    permission_denied: "Отказан достъп",
    access_denied: "Отказан достъп",
    unauthorized: "Неоторизиран",
    forbidden: "Забранено",
    not_found: "Не е намерено",
    page_not_found: "Страницата не е намерена",

    // 数据操作
    view: "Преглед",
    view_details: "Виж детайли",
    show_more: "Покажи още",
    show_less: "Покажи по-малко",
    expand: "Разшири",
    collapse: "Свий",
    select_all: "Избери всички",
    deselect_all: "Премахни селекцията",
    clear: "Изчисти",
    reset: "Нулирай",
    apply: "Приложи",

    // 导出导入
    export: "Експортирай",
    import: "Импортирай",
    export_csv: "Експорт в CSV",
    export_excel: "Експорт в Excel",
    export_pdf: "Експорт в PDF",
    print: "Печат",

    // 其他常用
    yes: "Да",
    no: "Не",
    ok: "ОК",
    done: "Готово",
    all: "Всички",
    none: "Няма",
    other: "Друго",
    optional: "По избор",
    required: "Задължително",
    default: "По подразбиране",
    custom: "Персонализиран",
    auto: "Автоматично",
    manual: "Ръчно"
  }
}
