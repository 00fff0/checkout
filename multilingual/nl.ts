export default {
  checkout: {
    // 左侧面板
    payment: "Betaling:",
    convert_into: "Omrekenen naar",
    security_info: "Uw betaling is beveiligd met SSL-encryptie",
    order_no: "Bestelnr.",
    powered_by: "Powered by",
    terms: "Voorwaarden",
    privacy: "Privacy",

    // 支付方式
    payment_methods: "Betaalmethoden",

    // 银行卡信息
    bank_card_info: "Kaartgegevens",
    card_number: "Kaartnummer",
    cvv: "CVV",
    cvv_tip: "De CVV bestaat uit de laatste 3 cijfers op de achterkant van uw Visa-, MasterCard- of JCB-kaart.",
    what: "Wat?",

    // 账单地址
    billing_address: "Factuuradres",
    first_name: "Voornaam",
    last_name: "Achternaam",
    country_or_region: "Land of regio",
    street: "Straat",
    city_town: "Stad/Plaats",
    state_province: "Provincie",
    zip_code: "Postcode",
    email: "E-mail",
    phone: "Telefoon",

    // USDT支付
    network: "Netwerk",
    qr_code: "QR-code",
    payment_completed: "Betaling voltooid",
    usdt_notice_1: "Stuur alleen USDT naar dit adres via TRC20. Munten die naar het verkeerde netwerk worden gestuurd, gaan waarschijnlijk permanent verloren.",
    usdt_notice_2: "Er kan een vertraging van enkele minuten optreden na de overdracht van fondsen op de blockchain.",
    usdt_notice_3: "Maak binnen 30 minuten {amount} USDT over naar het adres",

    // SEPA/银行转账
    bank_details_title: "Gebruik onderstaande bankgegevens voor de overschrijving",
    receiving_account: "Ontvangende rekening",
    additional_info: "Aanvullende informatie",
    sepa_notice_1: "Zorg ervoor dat de naam van de afzender overeenkomt met uw geverifieerde KYC-naam.",
    sepa_notice_2: "Overboekingskosten zijn voor rekening van de afzender. De bestelling wordt bevestigd op basis van het daadwerkelijk ontvangen bedrag.",
    sepa_notice_3: "Overboekingen worden naar verwachting binnen 0-3 werkdagen voltooid.",

    // 银行转账
    payment_account: "Betaalrekening",
    bank_name: "Banknaam",
    bank_account_number: "Bankrekeningnummer",
    name: "Naam",
    transferred: "Overgemaakt",
    bank_transfer_notice: "Gebruik uw betaalrekening om het geld over te maken naar de ontvangende rekening. Het geld wordt niet automatisch door het platform overgemaakt.",

    // PER Transfer
    per_transfer_info: "PER-overboekingsinformatie",
    identification_type: "Identificatietype",
    id_number: "Identificatienummer",

    // 按钮
    make_payment: "BETALING UITVOEREN",
    processing: "Verwerken...",

    // 提示信息
    payment_notice: "Vanwege wisselkoersen kan het bedrag op uw afschrift enigszins afwijken van de werkelijke prijs.",
    copy_success: "Kopiëren geslaagd",

    // 验证错误
    first_name_empty: "Voornaam mag niet leeg zijn",
    last_name_empty: "Achternaam mag niet leeg zijn",
    first_name_invalid: "Voornaam mag geen cijfers of @ bevatten",
    last_name_invalid: "Achternaam mag geen cijfers of @ bevatten",
    email_empty: "E-mail mag niet leeg zijn",
    email_invalid: "Voer een geldig e-mailadres in",
    phone_empty: "Telefoon mag niet leeg zijn",
    id_type_empty: "Selecteer een identificatietype",
    id_number_empty: "Identificatienummer mag niet leeg zijn",
    bank_name_required: "Voer een banknaam in.",
    bank_account_required: "Voer een bankrekeningnummer in.",
    name_required: "Voer een naam in.",
    verification_required: "Voltooi eerst de verificatie.",
    payment_failed: "Betaling mislukt, probeer het opnieuw",
    payment_processing_failed: "Betalingsverwerking mislukt",
    google_pay_loading: "Google Pay wordt nog geladen, probeer het later opnieuw",

    // 结果页面
    payment_successful: "Betaling geslaagd",
    payment_failed_result: "Betaling mislukt",
    payment_processing: "Betaling wordt verwerkt...",
    confirm: "Bevestigen",
    transaction_completed: "Transactie voltooid",
    transaction_failed: "Transactie mislukt",
    transaction_processing: "Transactie wordt verwerkt",
    not_paid_in_time: "U heeft niet op tijd betaald",
    transaction_confirm_time: "Transactie wordt naar verwachting binnen 3 minuten bevestigd",
    view_on_browser: "Bekijken in browser",
    link_expired: "Sorry, deze link is al gebruikt",

    // 错误页面
    return: "Terug",

    // 银行转账页面
    basic_information: "Basisinformatie",
    bank_country: "Land van bank",
    bank_account_currency: "Rekeningvaluta",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Uw betalingsgegevens worden veilig versleuteld met 128-bit VeriSign SSL.",

    // SEPA 银行转账标签
    receiver_name: "Naam ontvanger",
    iban: "IBAN",
    bic: "BIC",
    reference: "Betalingskenmerk",
    reference_tip: "(Zorg ervoor dat u het juiste betalingskenmerk gebruikt voor de overboeking, anders mislukt de overboeking.)",

    // 支付方式名称
    pay_bank_card: "Bankkaart",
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
    pay_per_transfer: "PER-overboeking",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Identiteitskaart (CC)",
    id_type_ce: "Buitenlandse identiteitskaart (CE)",
    id_type_tin: "Belastingidentificatienummer (TIN)",
    id_type_pas: "Paspoort (PAS)",
    id_type_par: "Vertrekcertificaat (PAR)",
    id_type_lmi: "Militaire identificatie (LMI)",

    // 卡片验证消息
    card_number_empty: "Kaartnummer mag niet leeg zijn",
    exp_date_empty: "Vervaldatum mag niet leeg zijn",
    cvv_empty: "CVV mag niet leeg zijn",
    country_empty: "Land mag niet leeg zijn",
    street_empty: "Straat mag niet leeg zijn",
    city_empty: "Stad mag niet leeg zijn",
    state_empty: "Provincie mag niet leeg zijn",
    zip_empty: "Postcode mag niet leeg zijn",
    invalid_exp_date: "Ongeldige vervaldatum",
    invalid_cvv_format: "Ongeldig CVV-formaat",
    invalid_first_name_format: "Ongeldig voornaamformaat",
    invalid_last_name_format: "Ongeldig achternaamformaat",
    invalid_address_format: "Ongeldig adresformaat",
    invalid_email_format: "Ongeldig e-mailformaat",
    invalid_phone_format: "Telefoonnummer moet 6-15 cijfers bevatten",
    invalid_zip_format: "Ongeldig postcodeformaat",
    invalid_city_format: "Ongeldig stadsformaat",
    invalid_state_format: "Ongeldig provincie-formaat",

    // VnBankTransfer 组件
    bank_list: "Bankenlijst",
    more_banks: "Meer banken",
    collapse_list: "Lijst inklappen",
    virtual_account: "Virtuele rekening",

    // 组件适配通用
    loading: "Laden...",
    please_wait: "Even geduld",
    processing_request: "Uw verzoek wordt verwerkt",
    success: "Geslaagd",
    failed: "Mislukt",
    error: "Fout",
    warning: "Waarschuwing",
    info: "Informatie",
    completed: "Voltooid",
    pending: "In behandeling",
    cancelled: "Geannuleerd",
    expired: "Verlopen",
    timeout: "Time-out",

    // 通用操作
    cancel: "Annuleren",
    close: "Sluiten",
    save: "Opslaan",
    submit: "Verzenden",
    delete: "Verwijderen",
    edit: "Bewerken",
    add: "Toevoegen",
    remove: "Verwijderen",
    search: "Zoeken",
    filter: "Filteren",
    sort: "Sorteren",
    refresh: "Vernieuwen",
    retry: "Opnieuw proberen",
    back: "Terug",
    next: "Volgende",
    previous: "Vorige",
    continue: "Doorgaan",
    finish: "Voltooien",
    skip: "Overslaan",

    // 通用提示
    required_field: "Dit veld is verplicht",
    invalid_input: "Ongeldige invoer",
    please_select: "Selecteer",
    please_enter: "Voer in",
    no_data: "Geen gegevens beschikbaar",
    no_results: "Geen resultaten gevonden",
    operation_success: "Bewerking geslaagd",
    operation_failed: "Bewerking mislukt",
    save_success: "Opgeslagen",
    save_failed: "Opslaan mislukt",
    delete_success: "Verwijderd",
    delete_failed: "Verwijderen mislukt",
    update_success: "Bijgewerkt",
    update_failed: "Bijwerken mislukt",

    // 确认对话框
    confirm_delete: "Weet u zeker dat u wilt verwijderen?",
    confirm_cancel: "Weet u zeker dat u wilt annuleren?",
    confirm_submit: "Weet u zeker dat u wilt verzenden?",
    cannot_undo: "Deze actie kan niet ongedaan worden gemaakt",

    // 时间相关
    today: "Vandaag",
    yesterday: "Gisteren",
    tomorrow: "Morgen",
    this_week: "Deze week",
    this_month: "Deze maand",
    last_week: "Vorige week",
    last_month: "Vorige maand",

    // 数量单位
    total: "Totaal",
    subtotal: "Subtotaal",
    amount: "Bedrag",
    quantity: "Aantal",
    price: "Prijs",
    discount: "Korting",
    tax: "Belasting",
    fee: "Kosten",

    // 网络相关
    network_error: "Netwerkfout",
    connection_failed: "Verbinding mislukt",
    request_timeout: "Verzoek time-out",
    server_error: "Serverfout",
    please_check_network: "Controleer uw netwerkverbinding",

    // 表单验证
    too_short: "Te kort",
    too_long: "Te lang",
    invalid_format: "Ongeldig formaat",
    must_be_number: "Moet een getal zijn",
    must_be_positive: "Moet positief zijn",
    out_of_range: "Buiten bereik",

    // 文件操作
    upload: "Uploaden",
    download: "Downloaden",
    file: "Bestand",
    image: "Afbeelding",
    document: "Document",
    attachment: "Bijlage",
    select_file: "Bestand selecteren",
    file_too_large: "Bestand is te groot",
    invalid_file_type: "Ongeldig bestandstype",
    upload_success: "Upload geslaagd",
    upload_failed: "Upload mislukt",

    // 分页
    page: "Pagina",
    per_page: "Per pagina",
    first_page: "Eerste pagina",
    last_page: "Laatste pagina",
    showing: "Tonen",
    of: "van",
    items: "items",

    // 状态标签
    active: "Actief",
    inactive: "Inactief",
    enabled: "Ingeschakeld",
    disabled: "Uitgeschakeld",
    online: "Online",
    offline: "Offline",
    available: "Beschikbaar",
    unavailable: "Niet beschikbaar",
    in_stock: "Op voorraad",
    out_of_stock: "Niet op voorraad",

    // 通知消息
    notification: "Melding",
    message: "Bericht",
    alert: "Waarschuwing",
    reminder: "Herinnering",
    new_message: "Nieuw bericht",
    no_notifications: "Geen meldingen",
    mark_as_read: "Markeren als gelezen",
    mark_all_read: "Alles als gelezen markeren",

    // 权限相关
    permission_denied: "Toestemming geweigerd",
    access_denied: "Toegang geweigerd",
    unauthorized: "Niet geautoriseerd",
    forbidden: "Verboden",
    not_found: "Niet gevonden",
    page_not_found: "Pagina niet gevonden",

    // 数据操作
    view: "Bekijken",
    view_details: "Details bekijken",
    show_more: "Meer tonen",
    show_less: "Minder tonen",
    expand: "Uitvouwen",
    collapse: "Invouwen",
    select_all: "Alles selecteren",
    deselect_all: "Alles deselecteren",
    clear: "Wissen",
    reset: "Resetten",
    apply: "Toepassen",

    // 导出导入
    export: "Exporteren",
    import: "Importeren",
    export_csv: "Exporteren als CSV",
    export_excel: "Exporteren als Excel",
    export_pdf: "Exporteren als PDF",
    print: "Afdrukken",

    // 其他常用
    yes: "Ja",
    no: "Nee",
    ok: "OK",
    done: "Klaar",
    all: "Alle",
    none: "Geen",
    other: "Anders",
    optional: "Optioneel",
    required: "Verplicht",
    default: "Standaard",
    custom: "Aangepast",
    auto: "Automatisch",
    manual: "Handmatig"
  }
}
