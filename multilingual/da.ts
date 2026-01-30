export default {
  checkout: {
    // 左侧面板
    payment: "Betaling:",
    convert_into: "Konverter til",
    security_info: "Din betaling er sikret med SSL-kryptering",
    order_no: "Ordrenr.",
    powered_by: "Powered by",
    terms: "Vilkår",
    privacy: "Privatlivspolitik",

    // 支付方式
    payment_methods: "Betalingsmetoder",

    // 银行卡信息
    bank_card_info: "Kortoplysninger",
    card_number: "Kortnummer",
    cvv: "CVV",
    cvv_tip: "CVV er de sidste 3 cifre på bagsiden af dit Visa-, MasterCard- eller JCB-kort.",
    what: "Hvad?",

    // 账单地址
    billing_address: "Faktureringsadresse",
    first_name: "Fornavn",
    last_name: "Efternavn",
    country_or_region: "Land eller region",
    street: "Gadeadresse",
    city_town: "By",
    state_province: "Region",
    zip_code: "Postnummer",
    email: "E-mail",
    phone: "Telefon",

    // USDT支付
    network: "Netværk",
    qr_code: "QR-kode",
    payment_completed: "Betaling gennemført",
    usdt_notice_1: "Send kun USDT til denne adresse via TRC20. Mønter sendt til det forkerte netværk vil sandsynligvis gå tabt permanent.",
    usdt_notice_2: "Der kan være en forsinkelse på nogle minutter efter overførslen af midler på blockchain.",
    usdt_notice_3: "Overfør venligst {amount} USDT til adressen inden for 30 minutter",

    // SEPA/银行转账
    bank_details_title: "Brug nedenstående bankoplysninger til at foretage overførslen",
    receiving_account: "Modtagerkonto",
    additional_info: "Yderligere oplysninger",
    sepa_notice_1: "Sørg for, at afsenderens navn matcher dit verificerede KYC-navn.",
    sepa_notice_2: "Overførselsgebyrer betales af afsenderen. Ordren bekræftes baseret på det faktisk modtagne beløb.",
    sepa_notice_3: "Overførsler forventes gennemført inden for 0-3 hverdage.",

    // 银行转账
    payment_account: "Betalingskonto",
    bank_name: "Banknavn",
    bank_account_number: "Bankkontonummer",
    name: "Navn",
    transferred: "Overført",
    bank_transfer_notice: "Brug din betalingskonto til at overføre pengene til modtagerkontoen. Penge overføres ikke automatisk af platformen.",

    // PER Transfer
    per_transfer_info: "PER-overførselsoplysninger",
    identification_type: "Identifikationstype",
    id_number: "ID-nummer",

    // 按钮
    make_payment: "GENNEMFØR BETALING",
    processing: "Behandler...",

    // 提示信息
    payment_notice: "På grund af valutakursen kan beløbet på din kontoudskrift afvige lidt fra den faktiske pris.",
    copy_success: "Kopieret",

    // 验证错误
    first_name_empty: "Fornavn må ikke være tomt",
    last_name_empty: "Efternavn må ikke være tomt",
    first_name_invalid: "Fornavn må ikke indeholde tal eller @-tegn",
    last_name_invalid: "Efternavn må ikke indeholde tal eller @-tegn",
    email_empty: "E-mail må ikke være tom",
    email_invalid: "Indtast en gyldig e-mailadresse",
    phone_empty: "Telefon må ikke være tom",
    id_type_empty: "Vælg en identifikationstype",
    id_number_empty: "ID-nummer må ikke være tomt",
    bank_name_required: "Indtast et banknavn.",
    bank_account_required: "Indtast et bankkontonummer.",
    name_required: "Indtast et navn.",
    verification_required: "Gennemfør verificeringen først.",
    payment_failed: "Betaling mislykkedes, prøv igen",
    payment_processing_failed: "Betalingsbehandling mislykkedes",
    google_pay_loading: "Google Pay indlæses stadig, prøv igen senere",

    // 结果页面
    payment_successful: "Betaling gennemført",
    payment_failed_result: "Betaling mislykkedes",
    payment_processing: "Betaling behandles...",
    confirm: "Bekræft",
    transaction_completed: "Transaktion gennemført",
    transaction_failed: "Transaktion mislykkedes",
    transaction_processing: "Transaktion behandles",
    not_paid_in_time: "Du har ikke betalt inden for den angivne tid",
    transaction_confirm_time: "Transaktion forventes bekræftet inden for 3 minutter",
    view_on_browser: "Vis i browser",
    link_expired: "Beklager, dette link er allerede brugt",

    // 错误页面
    return: "Tilbage",

    // 银行转账页面
    basic_information: "Grundlæggende oplysninger",
    bank_country: "Bankens land",
    bank_account_currency: "Kontovaluta",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Dine betalingsoplysninger krypteres sikkert med 128-bit VeriSign SSL.",

    // SEPA 银行转账标签
    receiver_name: "Modtagers navn",
    iban: "IBAN",
    bic: "BIC",
    reference: "Reference",
    reference_tip: "(Sørg for at bruge den korrekte referencekode til overførslen, ellers vil overførslen mislykkes.)",

    // 支付方式名称
    pay_bank_card: "Betalingskort",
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
    pay_per_transfer: "PER-overførsel",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Identitetskort (CC)",
    id_type_ce: "Udenlandsk identitetskort (CE)",
    id_type_tin: "Skatteidentifikationsnummer (TIN)",
    id_type_pas: "Pas (PAS)",
    id_type_par: "Udrejsecertifikat (PAR)",
    id_type_lmi: "Militær legitimation (LMI)",

    // 卡片验证消息
    card_number_empty: "Kortnummer må ikke være tomt",
    exp_date_empty: "Udløbsdato må ikke være tom",
    cvv_empty: "CVV må ikke være tom",
    country_empty: "Land må ikke være tomt",
    street_empty: "Gadeadresse må ikke være tom",
    city_empty: "By må ikke være tom",
    state_empty: "Region må ikke være tom",
    zip_empty: "Postnummer må ikke være tomt",
    invalid_exp_date: "Ugyldig udløbsdato",
    invalid_cvv_format: "Ugyldigt CVV-format",
    invalid_first_name_format: "Ugyldigt fornavnsformat",
    invalid_last_name_format: "Ugyldigt efternavnsformat",
    invalid_address_format: "Ugyldigt adresseformat",
    invalid_email_format: "Ugyldigt e-mailformat",
    invalid_phone_format: "Telefonnummer skal indeholde 6-15 cifre",
    invalid_zip_format: "Ugyldigt postnummerformat",
    invalid_city_format: "Ugyldigt byformat",
    invalid_state_format: "Ugyldigt regions-format",

    // VnBankTransfer 组件
    bank_list: "Bankliste",
    more_banks: "Flere banker",
    collapse_list: "Skjul liste",
    virtual_account: "Virtuel konto",

    // 组件适配通用
    loading: "Indlæser...",
    please_wait: "Vent venligst",
    processing_request: "Behandler din anmodning",
    success: "Gennemført",
    failed: "Mislykkedes",
    error: "Fejl",
    warning: "Advarsel",
    info: "Information",
    completed: "Fuldført",
    pending: "Afventer",
    cancelled: "Annulleret",
    expired: "Udløbet",
    timeout: "Timeout",

    // 通用操作
    cancel: "Annuller",
    close: "Luk",
    save: "Gem",
    submit: "Indsend",
    delete: "Slet",
    edit: "Rediger",
    add: "Tilføj",
    remove: "Fjern",
    search: "Søg",
    filter: "Filtrer",
    sort: "Sorter",
    refresh: "Opdater",
    retry: "Prøv igen",
    back: "Tilbage",
    next: "Næste",
    previous: "Forrige",
    continue: "Fortsæt",
    finish: "Afslut",
    skip: "Spring over",

    // 通用提示
    required_field: "Dette felt er påkrævet",
    invalid_input: "Ugyldig indtastning",
    please_select: "Vælg venligst",
    please_enter: "Indtast venligst",
    no_data: "Ingen data tilgængelig",
    no_results: "Ingen resultater fundet",
    operation_success: "Handling gennemført",
    operation_failed: "Handling mislykkedes",
    save_success: "Gemt",
    save_failed: "Kunne ikke gemme",
    delete_success: "Slettet",
    delete_failed: "Kunne ikke slette",
    update_success: "Opdateret",
    update_failed: "Kunne ikke opdatere",

    // 确认对话框
    confirm_delete: "Er du sikker på, at du vil slette?",
    confirm_cancel: "Er du sikker på, at du vil annullere?",
    confirm_submit: "Er du sikker på, at du vil indsende?",
    cannot_undo: "Denne handling kan ikke fortrydes",

    // 时间相关
    today: "I dag",
    yesterday: "I går",
    tomorrow: "I morgen",
    this_week: "Denne uge",
    this_month: "Denne måned",
    last_week: "Sidste uge",
    last_month: "Sidste måned",

    // 数量单位
    total: "Total",
    subtotal: "Subtotal",
    amount: "Beløb",
    quantity: "Antal",
    price: "Pris",
    discount: "Rabat",
    tax: "Skat",
    fee: "Gebyr",

    // 网络相关
    network_error: "Netværksfejl",
    connection_failed: "Forbindelse mislykkedes",
    request_timeout: "Anmodning timeout",
    server_error: "Serverfejl",
    please_check_network: "Tjek din netværksforbindelse",

    // 表单验证
    too_short: "For kort",
    too_long: "For lang",
    invalid_format: "Ugyldigt format",
    must_be_number: "Skal være et tal",
    must_be_positive: "Skal være positivt",
    out_of_range: "Uden for interval",

    // 文件操作
    upload: "Upload",
    download: "Download",
    file: "Fil",
    image: "Billede",
    document: "Dokument",
    attachment: "Vedhæftning",
    select_file: "Vælg fil",
    file_too_large: "Filen er for stor",
    invalid_file_type: "Ugyldig filtype",
    upload_success: "Upload gennemført",
    upload_failed: "Upload mislykkedes",

    // 分页
    page: "Side",
    per_page: "Per side",
    first_page: "Første side",
    last_page: "Sidste side",
    showing: "Viser",
    of: "af",
    items: "elementer",

    // 状态标签
    active: "Aktiv",
    inactive: "Inaktiv",
    enabled: "Aktiveret",
    disabled: "Deaktiveret",
    online: "Online",
    offline: "Offline",
    available: "Tilgængelig",
    unavailable: "Ikke tilgængelig",
    in_stock: "På lager",
    out_of_stock: "Ikke på lager",

    // 通知消息
    notification: "Notifikation",
    message: "Besked",
    alert: "Advarsel",
    reminder: "Påmindelse",
    new_message: "Ny besked",
    no_notifications: "Ingen notifikationer",
    mark_as_read: "Marker som læst",
    mark_all_read: "Marker alle som læst",

    // 权限相关
    permission_denied: "Adgang nægtet",
    access_denied: "Adgang nægtet",
    unauthorized: "Ikke autoriseret",
    forbidden: "Forbudt",
    not_found: "Ikke fundet",
    page_not_found: "Side ikke fundet",

    // 数据操作
    view: "Vis",
    view_details: "Vis detaljer",
    show_more: "Vis mere",
    show_less: "Vis mindre",
    expand: "Udvid",
    collapse: "Skjul",
    select_all: "Vælg alle",
    deselect_all: "Fravælg alle",
    clear: "Ryd",
    reset: "Nulstil",
    apply: "Anvend",

    // 导出导入
    export: "Eksporter",
    import: "Importer",
    export_csv: "Eksporter CSV",
    export_excel: "Eksporter Excel",
    export_pdf: "Eksporter PDF",
    print: "Udskriv",

    // 其他常用
    yes: "Ja",
    no: "Nej",
    ok: "OK",
    done: "Færdig",
    all: "Alle",
    none: "Ingen",
    other: "Andet",
    optional: "Valgfri",
    required: "Påkrævet",
    default: "Standard",
    custom: "Tilpasset",
    auto: "Automatisk",
    manual: "Manuel"
  }
}
