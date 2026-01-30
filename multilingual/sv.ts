export default {
  checkout: {
    // 左侧面板
    payment: "Betalning:",
    convert_into: "Konvertera till",
    security_info: "Din betalning är säkrad med SSL-kryptering",
    order_no: "Ordernr",
    powered_by: "Powered by",
    terms: "Villkor",
    privacy: "Integritet",

    // 支付方式
    payment_methods: "Betalningsmetoder",

    // 银行卡信息
    bank_card_info: "Kortinformation",
    card_number: "Kortnummer",
    cvv: "CVV",
    cvv_tip: "CVV är de sista 3 siffrorna på baksidan av ditt Visa-, MasterCard- eller JCB-kort.",
    what: "Vad?",

    // 账单地址
    billing_address: "Faktureringsadress",
    first_name: "Förnamn",
    last_name: "Efternamn",
    country_or_region: "Land eller region",
    street: "Gatuadress",
    city_town: "Stad/Ort",
    state_province: "Län/Provins",
    zip_code: "Postnummer",
    email: "E-post",
    phone: "Telefon",

    // USDT支付
    network: "Nätverk",
    qr_code: "QR-kod",
    payment_completed: "Betalning slutförd",
    usdt_notice_1: "Skicka endast USDT till denna adress via TRC20. Mynt som skickas till fel nätverk kommer sannolikt att gå förlorade permanent.",
    usdt_notice_2: "Det kan uppstå en fördröjning på några minuter efter överföringen av medel på blockkedjan.",
    usdt_notice_3: "Överför {amount} USDT till adressen inom 30 minuter",

    // SEPA/银行转账
    bank_details_title: "Använd bankuppgifterna nedan för att göra överföringen",
    receiving_account: "Mottagarkonto",
    additional_info: "Ytterligare information",
    sepa_notice_1: "Se till att avsändarens namn matchar ditt verifierade KYC-namn.",
    sepa_notice_2: "Överföringsavgifter betalas av avsändaren. Ordern bekräftas baserat på det faktiskt mottagna beloppet.",
    sepa_notice_3: "Överföringar förväntas slutföras inom 0-3 arbetsdagar.",

    // 银行转账
    payment_account: "Betalningskonto",
    bank_name: "Banknamn",
    bank_account_number: "Bankkontonummer",
    name: "Namn",
    transferred: "Överfört",
    bank_transfer_notice: "Använd ditt betalningskonto för att överföra pengarna till mottagarkontot. Pengar överförs inte automatiskt av plattformen.",

    // PER Transfer
    per_transfer_info: "PER-överföringsinformation",
    identification_type: "Identifieringstyp",
    id_number: "ID-nummer",

    // 按钮
    make_payment: "GENOMFÖR BETALNING",
    processing: "Bearbetar...",

    // 提示信息
    payment_notice: "På grund av valutakursen kan beloppet som visas på ditt kontoutdrag skilja sig något från det faktiska priset.",
    copy_success: "Kopiering lyckades",

    // 验证错误
    first_name_empty: "Förnamn kan inte vara tomt",
    last_name_empty: "Efternamn kan inte vara tomt",
    first_name_invalid: "Förnamn får inte innehålla siffror eller @-tecken",
    last_name_invalid: "Efternamn får inte innehålla siffror eller @-tecken",
    email_empty: "E-post kan inte vara tom",
    email_invalid: "Ange en giltig e-postadress",
    phone_empty: "Telefon kan inte vara tom",
    id_type_empty: "Välj en identifieringstyp",
    id_number_empty: "ID-nummer kan inte vara tomt",
    bank_name_required: "Ange ett banknamn.",
    bank_account_required: "Ange ett bankkontonummer.",
    name_required: "Ange ett namn.",
    verification_required: "Slutför verifieringen först.",
    payment_failed: "Betalningen misslyckades, försök igen",
    payment_processing_failed: "Betalningsbehandling misslyckades",
    google_pay_loading: "Google Pay laddas fortfarande, försök igen senare",

    // 结果页面
    payment_successful: "Betalning lyckades",
    payment_failed_result: "Betalning misslyckades",
    payment_processing: "Betalning bearbetas...",
    confirm: "Bekräfta",
    transaction_completed: "Transaktion slutförd",
    transaction_failed: "Transaktion misslyckades",
    transaction_processing: "Transaktion bearbetas",
    not_paid_in_time: "Du har inte betalat inom angiven tid",
    transaction_confirm_time: "Transaktionen förväntas bekräftas inom 3 minuter",
    view_on_browser: "Visa i webbläsare",
    link_expired: "Tyvärr, denna länk har redan använts",

    // 错误页面
    return: "Tillbaka",

    // 银行转账页面
    basic_information: "Grundläggande information",
    bank_country: "Bankens land",
    bank_account_currency: "Kontovaluta",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Dina betalningsuppgifter krypteras säkert med 128-bitars VeriSign SSL.",

    // SEPA 银行转账标签
    receiver_name: "Mottagarens namn",
    iban: "IBAN",
    bic: "BIC",
    reference: "Referens",
    reference_tip: "(Se till att använda rätt referenskod för överföringen, annars misslyckas den.)",

    // 支付方式名称
    pay_bank_card: "Bankkort",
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
    pay_per_transfer: "PER-överföring",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Identitetskort (CC)",
    id_type_ce: "Utländskt identitetskort (CE)",
    id_type_tin: "Skatteregistreringsnummer (TIN)",
    id_type_pas: "Pass (PAS)",
    id_type_par: "Avreseintyg (PAR)",
    id_type_lmi: "Militär legitimation (LMI)",

    // 卡片验证消息
    card_number_empty: "Kortnummer kan inte vara tomt",
    exp_date_empty: "Utgångsdatum kan inte vara tomt",
    cvv_empty: "CVV kan inte vara tomt",
    country_empty: "Land kan inte vara tomt",
    street_empty: "Gatuadress kan inte vara tom",
    city_empty: "Stad kan inte vara tom",
    state_empty: "Län kan inte vara tomt",
    zip_empty: "Postnummer kan inte vara tomt",
    invalid_exp_date: "Ogiltigt utgångsdatum",
    invalid_cvv_format: "Ogiltigt CVV-format",
    invalid_first_name_format: "Ogiltigt förnamnsformat",
    invalid_last_name_format: "Ogiltigt efternamnsformat",
    invalid_address_format: "Ogiltigt adressformat",
    invalid_email_format: "Ogiltigt e-postformat",
    invalid_phone_format: "Telefonnumret måste innehålla 6-15 siffror",
    invalid_zip_format: "Ogiltigt postnummerformat",
    invalid_city_format: "Ogiltigt stadsformat",
    invalid_state_format: "Ogiltigt läns-/provinsformat",

    // VnBankTransfer 组件
    bank_list: "Banklista",
    more_banks: "Fler banker",
    collapse_list: "Dölj lista",
    virtual_account: "Virtuellt konto",

    // 组件适配通用
    loading: "Laddar...",
    please_wait: "Vänta",
    processing_request: "Bearbetar din förfrågan",
    success: "Lyckades",
    failed: "Misslyckades",
    error: "Fel",
    warning: "Varning",
    info: "Information",
    completed: "Slutförd",
    pending: "Väntar",
    cancelled: "Avbruten",
    expired: "Utgången",
    timeout: "Timeout",

    // 通用操作
    cancel: "Avbryt",
    close: "Stäng",
    save: "Spara",
    submit: "Skicka",
    delete: "Ta bort",
    edit: "Redigera",
    add: "Lägg till",
    remove: "Ta bort",
    search: "Sök",
    filter: "Filtrera",
    sort: "Sortera",
    refresh: "Uppdatera",
    retry: "Försök igen",
    back: "Tillbaka",
    next: "Nästa",
    previous: "Föregående",
    continue: "Fortsätt",
    finish: "Slutför",
    skip: "Hoppa över",

    // 通用提示
    required_field: "Detta fält är obligatoriskt",
    invalid_input: "Ogiltig inmatning",
    please_select: "Välj",
    please_enter: "Ange",
    no_data: "Ingen data tillgänglig",
    no_results: "Inga resultat hittades",
    operation_success: "Åtgärd lyckades",
    operation_failed: "Åtgärd misslyckades",
    save_success: "Sparat",
    save_failed: "Kunde inte spara",
    delete_success: "Borttaget",
    delete_failed: "Kunde inte ta bort",
    update_success: "Uppdaterat",
    update_failed: "Kunde inte uppdatera",

    // 确认对话框
    confirm_delete: "Är du säker på att du vill ta bort?",
    confirm_cancel: "Är du säker på att du vill avbryta?",
    confirm_submit: "Är du säker på att du vill skicka?",
    cannot_undo: "Denna åtgärd kan inte ångras",

    // 时间相关
    today: "Idag",
    yesterday: "Igår",
    tomorrow: "Imorgon",
    this_week: "Denna vecka",
    this_month: "Denna månad",
    last_week: "Förra veckan",
    last_month: "Förra månaden",

    // 数量单位
    total: "Totalt",
    subtotal: "Delsumma",
    amount: "Belopp",
    quantity: "Antal",
    price: "Pris",
    discount: "Rabatt",
    tax: "Skatt",
    fee: "Avgift",

    // 网络相关
    network_error: "Nätverksfel",
    connection_failed: "Anslutning misslyckades",
    request_timeout: "Förfrågan tog för lång tid",
    server_error: "Serverfel",
    please_check_network: "Kontrollera din nätverksanslutning",

    // 表单验证
    too_short: "För kort",
    too_long: "För lång",
    invalid_format: "Ogiltigt format",
    must_be_number: "Måste vara ett nummer",
    must_be_positive: "Måste vara positivt",
    out_of_range: "Utanför intervall",

    // 文件操作
    upload: "Ladda upp",
    download: "Ladda ner",
    file: "Fil",
    image: "Bild",
    document: "Dokument",
    attachment: "Bilaga",
    select_file: "Välj fil",
    file_too_large: "Filen är för stor",
    invalid_file_type: "Ogiltig filtyp",
    upload_success: "Uppladdning lyckades",
    upload_failed: "Uppladdning misslyckades",

    // 分页
    page: "Sida",
    per_page: "Per sida",
    first_page: "Första sidan",
    last_page: "Sista sidan",
    showing: "Visar",
    of: "av",
    items: "objekt",

    // 状态标签
    active: "Aktiv",
    inactive: "Inaktiv",
    enabled: "Aktiverad",
    disabled: "Inaktiverad",
    online: "Online",
    offline: "Offline",
    available: "Tillgänglig",
    unavailable: "Ej tillgänglig",
    in_stock: "I lager",
    out_of_stock: "Slut i lager",

    // 通知消息
    notification: "Notifikation",
    message: "Meddelande",
    alert: "Varning",
    reminder: "Påminnelse",
    new_message: "Nytt meddelande",
    no_notifications: "Inga notifikationer",
    mark_as_read: "Markera som läst",
    mark_all_read: "Markera alla som lästa",

    // 权限相关
    permission_denied: "Åtkomst nekad",
    access_denied: "Tillträde nekat",
    unauthorized: "Ej auktoriserad",
    forbidden: "Förbjudet",
    not_found: "Hittades inte",
    page_not_found: "Sidan hittades inte",

    // 数据操作
    view: "Visa",
    view_details: "Visa detaljer",
    show_more: "Visa mer",
    show_less: "Visa mindre",
    expand: "Expandera",
    collapse: "Dölj",
    select_all: "Välj alla",
    deselect_all: "Avmarkera alla",
    clear: "Rensa",
    reset: "Återställ",
    apply: "Tillämpa",

    // 导出导入
    export: "Exportera",
    import: "Importera",
    export_csv: "Exportera CSV",
    export_excel: "Exportera Excel",
    export_pdf: "Exportera PDF",
    print: "Skriv ut",

    // 其他常用
    yes: "Ja",
    no: "Nej",
    ok: "OK",
    done: "Klar",
    all: "Alla",
    none: "Ingen",
    other: "Annat",
    optional: "Valfritt",
    required: "Obligatoriskt",
    default: "Standard",
    custom: "Anpassad",
    auto: "Automatisk",
    manual: "Manuell"
  }
}
