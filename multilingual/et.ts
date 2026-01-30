export default {
  checkout: {
    // 左侧面板
    payment: "Makse:",
    convert_into: "Teisenda valuutasse",
    security_info: "Teie makse on kaitstud SSL-krüpteeringuga",
    order_no: "Tellimuse nr",
    powered_by: "Powered by",
    terms: "Tingimused",
    privacy: "Privaatsus",

    // 支付方式
    payment_methods: "Makseviisid",

    // 银行卡信息
    bank_card_info: "Kaardi andmed",
    card_number: "Kaardi number",
    cvv: "CVV",
    cvv_tip: "CVV on teie Visa, MasterCard või JCB kaardi tagaküljel olevad viimased 3 numbrit.",
    what: "Mis?",

    // 账单地址
    billing_address: "Arveldusaadress",
    first_name: "Eesnimi",
    last_name: "Perekonnanimi",
    country_or_region: "Riik või piirkond",
    street: "Tänav",
    city_town: "Linn",
    state_province: "Maakond",
    zip_code: "Postiindeks",
    email: "E-post",
    phone: "Telefon",

    // USDT支付
    network: "Võrk",
    qr_code: "QR-kood",
    payment_completed: "Makse tehtud",
    usdt_notice_1: "Palun saatke USDT sellele aadressile ainult TRC20 kaudu. Valesse võrku saadetud mündid lähevad tõenäoliselt igaveseks kaduma.",
    usdt_notice_2: "Pärast vahendite ülekandmist plokiahelas võib olla mõneminutiline viivitus.",
    usdt_notice_3: "Palun kandke 30 minuti jooksul aadressile {amount} USDT",

    // SEPA/银行转账
    bank_details_title: "Kasutage ülekande tegemiseks allolevaid pangaandmeid",
    receiving_account: "Saaja konto",
    additional_info: "Lisainfo",
    sepa_notice_1: "Veenduge, et saatja nimi ühtib teie kinnitatud KYC-nimega.",
    sepa_notice_2: "Ülekandetasud kannab saatja. Tellimus kinnitatakse tegelikult saadud summa alusel.",
    sepa_notice_3: "Ülekanded tehakse tavaliselt 0-3 tööpäeva jooksul.",

    // 银行转账
    payment_account: "Maksekonto",
    bank_name: "Panga nimi",
    bank_account_number: "Pangakonto number",
    name: "Nimi",
    transferred: "Ülekantud",
    bank_transfer_notice: "Kasutage oma maksekontot raha ülekandmiseks saaja kontole. Platvorm ei kanna raha automaatselt üle.",

    // PER Transfer
    per_transfer_info: "PER ülekande teave",
    identification_type: "Isikut tõendava dokumendi tüüp",
    id_number: "Isikukood",

    // 按钮
    make_payment: "SOORITA MAKSE",
    processing: "Töötlemine...",

    // 提示信息
    payment_notice: "Valuutakursi tõttu võib teie väljavõttel kuvatav summa tegelikust hinnast veidi erineda.",
    copy_success: "Kopeeritud",

    // 验证错误
    first_name_empty: "Eesnimi ei tohi olla tühi",
    last_name_empty: "Perekonnanimi ei tohi olla tühi",
    first_name_invalid: "Eesnimi ei tohi sisaldada numbreid ega @-märki",
    last_name_invalid: "Perekonnanimi ei tohi sisaldada numbreid ega @-märki",
    email_empty: "E-post ei tohi olla tühi",
    email_invalid: "Sisestage kehtiv e-posti aadress",
    phone_empty: "Telefon ei tohi olla tühi",
    id_type_empty: "Valige isikut tõendava dokumendi tüüp",
    id_number_empty: "Isikukood ei tohi olla tühi",
    bank_name_required: "Sisestage panga nimi.",
    bank_account_required: "Sisestage pangakonto number.",
    name_required: "Sisestage nimi.",
    verification_required: "Palun lõpetage esmalt kinnitamine.",
    payment_failed: "Makse ebaõnnestus, proovige uuesti",
    payment_processing_failed: "Makse töötlemine ebaõnnestus",
    google_pay_loading: "Google Pay laadib veel, proovige hiljem uuesti",

    // 结果页面
    payment_successful: "Makse õnnestus",
    payment_failed_result: "Makse ebaõnnestus",
    payment_processing: "Makse töötlemine...",
    confirm: "Kinnita",
    transaction_completed: "Tehing lõpetatud",
    transaction_failed: "Tehing ebaõnnestus",
    transaction_processing: "Tehingu töötlemine",
    not_paid_in_time: "Te ei maksnud määratud aja jooksul",
    transaction_confirm_time: "Tehing kinnitatakse eeldatavasti 3 minuti jooksul",
    view_on_browser: "Vaata brauseris",
    link_expired: "Vabandust, see link on juba kasutatud",

    // 错误页面
    return: "Tagasi",

    // 银行转账页面
    basic_information: "Põhiteave",
    bank_country: "Panga riik",
    bank_account_currency: "Konto valuuta",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Teie makseandmed krüpteeritakse turvaliselt 128-bitise VeriSign SSL-iga.",

    // SEPA 银行转账标签
    receiver_name: "Saaja nimi",
    iban: "IBAN",
    bic: "BIC",
    reference: "Viitenumber",
    reference_tip: "(Palun kasutage ülekande tegemisel õiget viitenumbrit, vastasel juhul ülekanne ebaõnnestub.)",

    // 支付方式名称
    pay_bank_card: "Pangakaart",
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
    pay_per_transfer: "PER ülekanne",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Isikutunnistus (CC)",
    id_type_ce: "Välismaalase isikutunnistus (CE)",
    id_type_tin: "Maksukohustuslase number (TIN)",
    id_type_pas: "Pass (PAS)",
    id_type_par: "Lahkumistõend (PAR)",
    id_type_lmi: "Sõjaväelase tunnistus (LMI)",

    // 卡片验证消息
    card_number_empty: "Kaardi number ei tohi olla tühi",
    exp_date_empty: "Aegumiskuupäev ei tohi olla tühi",
    cvv_empty: "CVV ei tohi olla tühi",
    country_empty: "Riik ei tohi olla tühi",
    street_empty: "Tänav ei tohi olla tühi",
    city_empty: "Linn ei tohi olla tühi",
    state_empty: "Maakond ei tohi olla tühi",
    zip_empty: "Postiindeks ei tohi olla tühi",
    invalid_exp_date: "Kehtetu aegumiskuupäev",
    invalid_cvv_format: "Kehtetu CVV formaat",
    invalid_first_name_format: "Kehtetu eesnime formaat",
    invalid_last_name_format: "Kehtetu perekonnanime formaat",
    invalid_address_format: "Kehtetu aadressi formaat",
    invalid_email_format: "Kehtetu e-posti formaat",
    invalid_phone_format: "Telefoninumber peab olema 6-15 numbrit",
    invalid_zip_format: "Kehtetu postiindeksi formaat",
    invalid_city_format: "Kehtetu linna formaat",
    invalid_state_format: "Kehtetu maakonna formaat",

    // VnBankTransfer 组件
    bank_list: "Pankade nimekiri",
    more_banks: "Rohkem panku",
    collapse_list: "Ahenda nimekiri",
    virtual_account: "Virtuaalne konto",

    // 组件适配通用
    loading: "Laadimine...",
    please_wait: "Palun oodake",
    processing_request: "Teie päringu töötlemine",
    success: "Õnnestus",
    failed: "Ebaõnnestus",
    error: "Viga",
    warning: "Hoiatus",
    info: "Teave",
    completed: "Lõpetatud",
    pending: "Ootel",
    cancelled: "Tühistatud",
    expired: "Aegunud",
    timeout: "Aeg läbi",

    // 通用操作
    cancel: "Tühista",
    close: "Sulge",
    save: "Salvesta",
    submit: "Esita",
    delete: "Kustuta",
    edit: "Muuda",
    add: "Lisa",
    remove: "Eemalda",
    search: "Otsi",
    filter: "Filtreeri",
    sort: "Sorteeri",
    refresh: "Värskenda",
    retry: "Proovi uuesti",
    back: "Tagasi",
    next: "Järgmine",
    previous: "Eelmine",
    continue: "Jätka",
    finish: "Lõpeta",
    skip: "Jäta vahele",

    // 通用提示
    required_field: "See väli on kohustuslik",
    invalid_input: "Kehtetu sisend",
    please_select: "Palun valige",
    please_enter: "Palun sisestage",
    no_data: "Andmed puuduvad",
    no_results: "Tulemusi ei leitud",
    operation_success: "Toiming õnnestus",
    operation_failed: "Toiming ebaõnnestus",
    save_success: "Edukalt salvestatud",
    save_failed: "Salvestamine ebaõnnestus",
    delete_success: "Edukalt kustutatud",
    delete_failed: "Kustutamine ebaõnnestus",
    update_success: "Edukalt uuendatud",
    update_failed: "Uuendamine ebaõnnestus",

    // 确认对话框
    confirm_delete: "Kas olete kindel, et soovite kustutada?",
    confirm_cancel: "Kas olete kindel, et soovite tühistada?",
    confirm_submit: "Kas olete kindel, et soovite esitada?",
    cannot_undo: "Seda toimingut ei saa tagasi võtta",

    // 时间相关
    today: "Täna",
    yesterday: "Eile",
    tomorrow: "Homme",
    this_week: "Sel nädalal",
    this_month: "Sel kuul",
    last_week: "Eelmisel nädalal",
    last_month: "Eelmisel kuul",

    // 数量单位
    total: "Kokku",
    subtotal: "Vahesumma",
    amount: "Summa",
    quantity: "Kogus",
    price: "Hind",
    discount: "Allahindlus",
    tax: "Maks",
    fee: "Tasu",

    // 网络相关
    network_error: "Võrgu viga",
    connection_failed: "Ühendus ebaõnnestus",
    request_timeout: "Päringu aeg läbi",
    server_error: "Serveri viga",
    please_check_network: "Palun kontrollige võrguühendust",

    // 表单验证
    too_short: "Liiga lühike",
    too_long: "Liiga pikk",
    invalid_format: "Kehtetu formaat",
    must_be_number: "Peab olema number",
    must_be_positive: "Peab olema positiivne",
    out_of_range: "Vahemikust väljas",

    // 文件操作
    upload: "Laadi üles",
    download: "Laadi alla",
    file: "Fail",
    image: "Pilt",
    document: "Dokument",
    attachment: "Manus",
    select_file: "Vali fail",
    file_too_large: "Fail on liiga suur",
    invalid_file_type: "Kehtetu failitüüp",
    upload_success: "Üleslaadimine õnnestus",
    upload_failed: "Üleslaadimine ebaõnnestus",

    // 分页
    page: "Lehekülg",
    per_page: "Leheküljel",
    first_page: "Esimene lehekülg",
    last_page: "Viimane lehekülg",
    showing: "Kuvatakse",
    of: "/",
    items: "kirjet",

    // 状态标签
    active: "Aktiivne",
    inactive: "Mitteaktiivne",
    enabled: "Lubatud",
    disabled: "Keelatud",
    online: "Võrgus",
    offline: "Võrgust väljas",
    available: "Saadaval",
    unavailable: "Pole saadaval",
    in_stock: "Laos",
    out_of_stock: "Laost otsas",

    // 通知消息
    notification: "Teatis",
    message: "Sõnum",
    alert: "Hoiatus",
    reminder: "Meeldetuletus",
    new_message: "Uus sõnum",
    no_notifications: "Teatisi pole",
    mark_as_read: "Märgi loetuks",
    mark_all_read: "Märgi kõik loetuks",

    // 权限相关
    permission_denied: "Ligipääs keelatud",
    access_denied: "Juurdepääs keelatud",
    unauthorized: "Volitamata",
    forbidden: "Keelatud",
    not_found: "Ei leitud",
    page_not_found: "Lehekülge ei leitud",

    // 数据操作
    view: "Vaata",
    view_details: "Vaata üksikasju",
    show_more: "Näita rohkem",
    show_less: "Näita vähem",
    expand: "Laienda",
    collapse: "Ahenda",
    select_all: "Vali kõik",
    deselect_all: "Tühista valik",
    clear: "Tühjenda",
    reset: "Lähtesta",
    apply: "Rakenda",

    // 导出导入
    export: "Ekspordi",
    import: "Impordi",
    export_csv: "Ekspordi CSV",
    export_excel: "Ekspordi Excel",
    export_pdf: "Ekspordi PDF",
    print: "Prindi",

    // 其他常用
    yes: "Jah",
    no: "Ei",
    ok: "OK",
    done: "Valmis",
    all: "Kõik",
    none: "Mitte ükski",
    other: "Muu",
    optional: "Valikuline",
    required: "Kohustuslik",
    default: "Vaikimisi",
    custom: "Kohandatud",
    auto: "Automaatne",
    manual: "Käsitsi"
  }
}
