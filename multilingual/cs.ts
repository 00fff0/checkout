export default {
  checkout: {
    // 左侧面板
    payment: "Platba:",
    convert_into: "Převést na",
    security_info: "Vaše platba je zabezpečena šifrováním SSL",
    order_no: "Č. objednávky",
    powered_by: "Powered by",
    terms: "Podmínky",
    privacy: "Ochrana soukromí",

    // 支付方式
    payment_methods: "Platební metody",

    // 银行卡信息
    bank_card_info: "Údaje o kartě",
    card_number: "Číslo karty",
    cvv: "CVV",
    cvv_tip: "CVV jsou poslední 3 číslice na zadní straně vaší karty Visa, MasterCard nebo JCB.",
    what: "Co?",

    // 账单地址
    billing_address: "Fakturační adresa",
    first_name: "Jméno",
    last_name: "Příjmení",
    country_or_region: "Země nebo region",
    street: "Ulice",
    city_town: "Město",
    state_province: "Kraj",
    zip_code: "PSČ",
    email: "E-mail",
    phone: "Telefon",

    // USDT支付
    network: "Síť",
    qr_code: "QR kód",
    payment_completed: "Platba dokončena",
    usdt_notice_1: "Posílejte USDT na tuto adresu pouze prostřednictvím TRC20. Mince odeslané do nesprávné sítě budou pravděpodobně trvale ztraceny.",
    usdt_notice_2: "Po převodu prostředků na blockchainu může dojít ke zpoždění několika minut.",
    usdt_notice_3: "Převeďte prosím {amount} USDT na adresu do 30 minut",

    // SEPA/银行转账
    bank_details_title: "K provedení převodu použijte níže uvedené bankovní údaje",
    receiving_account: "Účet příjemce",
    additional_info: "Další informace",
    sepa_notice_1: "Ujistěte se, že jméno odesílatele odpovídá vašemu ověřenému jménu KYC.",
    sepa_notice_2: "Poplatky za převod hradí odesílatel. Objednávka bude potvrzena na základě skutečně přijaté částky.",
    sepa_notice_3: "Převody jsou obvykle dokončeny do 0-3 pracovních dnů.",

    // 银行转账
    payment_account: "Platební účet",
    bank_name: "Název banky",
    bank_account_number: "Číslo bankovního účtu",
    name: "Jméno",
    transferred: "Převedeno",
    bank_transfer_notice: "Použijte svůj platební účet k převodu peněz na účet příjemce. Platforma nepřevádí peníze automaticky.",

    // PER Transfer
    per_transfer_info: "Informace o převodu PER",
    identification_type: "Typ dokladu totožnosti",
    id_number: "Číslo dokladu",

    // 按钮
    make_payment: "PROVÉST PLATBU",
    processing: "Zpracování...",

    // 提示信息
    payment_notice: "Kvůli směnnému kurzu se může částka zobrazená na vašem výpisu mírně lišit od skutečné ceny.",
    copy_success: "Zkopírováno",

    // 验证错误
    first_name_empty: "Jméno nesmí být prázdné",
    last_name_empty: "Příjmení nesmí být prázdné",
    first_name_invalid: "Jméno nesmí obsahovat čísla ani znak @",
    last_name_invalid: "Příjmení nesmí obsahovat čísla ani znak @",
    email_empty: "E-mail nesmí být prázdný",
    email_invalid: "Zadejte platnou e-mailovou adresu",
    phone_empty: "Telefon nesmí být prázdný",
    id_type_empty: "Vyberte typ dokladu totožnosti",
    id_number_empty: "Číslo dokladu nesmí být prázdné",
    bank_name_required: "Zadejte název banky.",
    bank_account_required: "Zadejte číslo bankovního účtu.",
    name_required: "Zadejte jméno.",
    verification_required: "Nejprve dokončete ověření.",
    payment_failed: "Platba selhala, zkuste to prosím znovu",
    payment_processing_failed: "Zpracování platby selhalo",
    google_pay_loading: "Google Pay se stále načítá, zkuste to prosím později",

    // 结果页面
    payment_successful: "Platba proběhla úspěšně",
    payment_failed_result: "Platba selhala",
    payment_processing: "Zpracování platby...",
    confirm: "Potvrdit",
    transaction_completed: "Transakce dokončena",
    transaction_failed: "Transakce selhala",
    transaction_processing: "Zpracování transakce",
    not_paid_in_time: "Nezaplatili jste ve stanoveném čase",
    transaction_confirm_time: "Transakce by měla být potvrzena do 3 minut",
    view_on_browser: "Zobrazit v prohlížeči",
    link_expired: "Omlouváme se, tento odkaz již byl použit",

    // 错误页面
    return: "Zpět",

    // 银行转账页面
    basic_information: "Základní informace",
    bank_country: "Země banky",
    bank_account_currency: "Měna účtu",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Vaše platební údaje budou bezpečně zašifrovány 128bitovým certifikátem VeriSign SSL.",

    // SEPA 银行转账标签
    receiver_name: "Jméno příjemce",
    iban: "IBAN",
    bic: "BIC",
    reference: "Variabilní symbol",
    reference_tip: "(Ujistěte se, že používáte správný variabilní symbol pro převod, jinak převod selže.)",

    // 支付方式名称
    pay_bank_card: "Bankovní karta",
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
    pay_per_transfer: "Převod PER",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Občanský průkaz (CC)",
    id_type_ce: "Průkaz cizince (CE)",
    id_type_tin: "DIČ (TIN)",
    id_type_pas: "Pas (PAS)",
    id_type_par: "Výjezdní doklad (PAR)",
    id_type_lmi: "Vojenský průkaz (LMI)",

    // 卡片验证消息
    card_number_empty: "Číslo karty nesmí být prázdné",
    exp_date_empty: "Datum expirace nesmí být prázdné",
    cvv_empty: "CVV nesmí být prázdné",
    country_empty: "Země nesmí být prázdná",
    street_empty: "Ulice nesmí být prázdná",
    city_empty: "Město nesmí být prázdné",
    state_empty: "Kraj nesmí být prázdný",
    zip_empty: "PSČ nesmí být prázdné",
    invalid_exp_date: "Neplatné datum expirace",
    invalid_cvv_format: "Neplatný formát CVV",
    invalid_first_name_format: "Neplatný formát jména",
    invalid_last_name_format: "Neplatný formát příjmení",
    invalid_address_format: "Neplatný formát adresy",
    invalid_email_format: "Neplatný formát e-mailu",
    invalid_phone_format: "Telefonní číslo musí mít 6-15 číslic",
    invalid_zip_format: "Neplatný formát PSČ",
    invalid_city_format: "Neplatný formát města",
    invalid_state_format: "Neplatný formát kraje",

    // VnBankTransfer 组件
    bank_list: "Seznam bank",
    more_banks: "Více bank",
    collapse_list: "Sbalit seznam",
    virtual_account: "Virtuální účet",

    // 组件适配通用
    loading: "Načítání...",
    please_wait: "Čekejte prosím",
    processing_request: "Zpracování vašeho požadavku",
    success: "Úspěch",
    failed: "Selhalo",
    error: "Chyba",
    warning: "Upozornění",
    info: "Informace",
    completed: "Dokončeno",
    pending: "Čeká",
    cancelled: "Zrušeno",
    expired: "Vypršelo",
    timeout: "Časový limit",

    // 通用操作
    cancel: "Zrušit",
    close: "Zavřít",
    save: "Uložit",
    submit: "Odeslat",
    delete: "Smazat",
    edit: "Upravit",
    add: "Přidat",
    remove: "Odstranit",
    search: "Hledat",
    filter: "Filtrovat",
    sort: "Seřadit",
    refresh: "Obnovit",
    retry: "Opakovat",
    back: "Zpět",
    next: "Další",
    previous: "Předchozí",
    continue: "Pokračovat",
    finish: "Dokončit",
    skip: "Přeskočit",

    // 通用提示
    required_field: "Toto pole je povinné",
    invalid_input: "Neplatný vstup",
    please_select: "Vyberte",
    please_enter: "Zadejte",
    no_data: "Žádná data nejsou k dispozici",
    no_results: "Nebyly nalezeny žádné výsledky",
    operation_success: "Operace byla úspěšná",
    operation_failed: "Operace selhala",
    save_success: "Úspěšně uloženo",
    save_failed: "Uložení selhalo",
    delete_success: "Úspěšně smazáno",
    delete_failed: "Smazání selhalo",
    update_success: "Úspěšně aktualizováno",
    update_failed: "Aktualizace selhala",

    // 确认对话框
    confirm_delete: "Opravdu chcete smazat?",
    confirm_cancel: "Opravdu chcete zrušit?",
    confirm_submit: "Opravdu chcete odeslat?",
    cannot_undo: "Tuto akci nelze vrátit zpět",

    // 时间相关
    today: "Dnes",
    yesterday: "Včera",
    tomorrow: "Zítra",
    this_week: "Tento týden",
    this_month: "Tento měsíc",
    last_week: "Minulý týden",
    last_month: "Minulý měsíc",

    // 数量单位
    total: "Celkem",
    subtotal: "Mezisoučet",
    amount: "Částka",
    quantity: "Množství",
    price: "Cena",
    discount: "Sleva",
    tax: "Daň",
    fee: "Poplatek",

    // 网络相关
    network_error: "Chyba sítě",
    connection_failed: "Připojení selhalo",
    request_timeout: "Časový limit požadavku",
    server_error: "Chyba serveru",
    please_check_network: "Zkontrolujte prosím připojení k síti",

    // 表单验证
    too_short: "Příliš krátké",
    too_long: "Příliš dlouhé",
    invalid_format: "Neplatný formát",
    must_be_number: "Musí být číslo",
    must_be_positive: "Musí být kladné",
    out_of_range: "Mimo rozsah",

    // 文件操作
    upload: "Nahrát",
    download: "Stáhnout",
    file: "Soubor",
    image: "Obrázek",
    document: "Dokument",
    attachment: "Příloha",
    select_file: "Vybrat soubor",
    file_too_large: "Soubor je příliš velký",
    invalid_file_type: "Neplatný typ souboru",
    upload_success: "Nahrávání bylo úspěšné",
    upload_failed: "Nahrávání selhalo",

    // 分页
    page: "Strana",
    per_page: "Na stránku",
    first_page: "První strana",
    last_page: "Poslední strana",
    showing: "Zobrazeno",
    of: "z",
    items: "položek",

    // 状态标签
    active: "Aktivní",
    inactive: "Neaktivní",
    enabled: "Povoleno",
    disabled: "Zakázáno",
    online: "Online",
    offline: "Offline",
    available: "Dostupné",
    unavailable: "Nedostupné",
    in_stock: "Skladem",
    out_of_stock: "Není skladem",

    // 通知消息
    notification: "Oznámení",
    message: "Zpráva",
    alert: "Upozornění",
    reminder: "Připomínka",
    new_message: "Nová zpráva",
    no_notifications: "Žádná oznámení",
    mark_as_read: "Označit jako přečtené",
    mark_all_read: "Označit vše jako přečtené",

    // 权限相关
    permission_denied: "Přístup odepřen",
    access_denied: "Přístup odepřen",
    unauthorized: "Neautorizováno",
    forbidden: "Zakázáno",
    not_found: "Nenalezeno",
    page_not_found: "Stránka nenalezena",

    // 数据操作
    view: "Zobrazit",
    view_details: "Zobrazit podrobnosti",
    show_more: "Zobrazit více",
    show_less: "Zobrazit méně",
    expand: "Rozbalit",
    collapse: "Sbalit",
    select_all: "Vybrat vše",
    deselect_all: "Zrušit výběr",
    clear: "Vymazat",
    reset: "Obnovit",
    apply: "Použít",

    // 导出导入
    export: "Exportovat",
    import: "Importovat",
    export_csv: "Exportovat CSV",
    export_excel: "Exportovat Excel",
    export_pdf: "Exportovat PDF",
    print: "Tisk",

    // 其他常用
    yes: "Ano",
    no: "Ne",
    ok: "OK",
    done: "Hotovo",
    all: "Vše",
    none: "Nic",
    other: "Jiné",
    optional: "Volitelné",
    required: "Povinné",
    default: "Výchozí",
    custom: "Vlastní",
    auto: "Automaticky",
    manual: "Ručně"
  }
}
