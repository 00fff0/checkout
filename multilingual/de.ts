export default {
  checkout: {
    // 左侧面板
    payment: "Zahlung:",
    convert_into: "Umrechnung in",
    security_info: "Ihre Zahlung ist durch SSL-Verschlüsselung gesichert",
    order_no: "Bestellnr.",
    powered_by: "Powered by",
    terms: "AGB",
    privacy: "Datenschutz",

    // 支付方式
    payment_methods: "Zahlungsmethoden",

    // 银行卡信息
    bank_card_info: "Karteninformationen",
    card_number: "Kartennummer",
    cvv: "CVV",
    cvv_tip: "Die CVV besteht aus den letzten 3 Ziffern auf der Rückseite Ihrer Visa-, MasterCard- oder JCB-Karte.",
    what: "Was?",

    // 账单地址
    billing_address: "Rechnungsadresse",
    first_name: "Vorname",
    last_name: "Nachname",
    country_or_region: "Land oder Region",
    street: "Straße",
    city_town: "Stadt/Ort",
    state_province: "Bundesland/Provinz",
    zip_code: "Postleitzahl",
    email: "E-Mail",
    phone: "Telefon",

    // USDT支付
    network: "Netzwerk",
    qr_code: "QR-Code",
    payment_completed: "Zahlung abgeschlossen",
    usdt_notice_1: "Bitte senden Sie USDT nur über TRC20 an diese Adresse. Coins, die an das falsche Netzwerk gesendet werden, gehen wahrscheinlich dauerhaft verloren.",
    usdt_notice_2: "Nach der Übertragung auf der Blockchain kann es zu einer Verzögerung von einigen Minuten kommen.",
    usdt_notice_3: "Bitte überweisen Sie {amount} USDT innerhalb von 30 Minuten an die Adresse",

    // SEPA/银行转账
    bank_details_title: "Verwenden Sie die folgenden Bankdaten für die Überweisung",
    receiving_account: "Empfangskonto",
    additional_info: "Zusätzliche Informationen",
    sepa_notice_1: "Stellen Sie sicher, dass der Absendername mit Ihrem verifizierten KYC-Namen übereinstimmt.",
    sepa_notice_2: "Überweisungsgebühren trägt der Absender. Die Bestellung wird basierend auf dem tatsächlich erhaltenen Betrag bestätigt.",
    sepa_notice_3: "Überweisungen werden voraussichtlich innerhalb von 0-3 Werktagen abgeschlossen.",

    // 银行转账
    payment_account: "Zahlungskonto",
    bank_name: "Bankname",
    bank_account_number: "Bankkontonummer",
    name: "Name",
    transferred: "Überwiesen",
    bank_transfer_notice: "Bitte überweisen Sie den Betrag von Ihrem Zahlungskonto auf das Empfangskonto. Der Betrag wird nicht automatisch von der Plattform überwiesen.",

    // PER Transfer
    per_transfer_info: "PER-Überweisungsinformationen",
    identification_type: "Ausweisart",
    id_number: "Ausweisnummer",

    // 按钮
    make_payment: "ZAHLUNG DURCHFÜHREN",
    processing: "Verarbeitung...",

    // 提示信息
    payment_notice: "Aufgrund von Wechselkursschwankungen kann der auf Ihrer Abrechnung angezeigte Betrag geringfügig vom tatsächlichen Preis abweichen.",
    copy_success: "Kopieren erfolgreich",

    // 验证错误
    first_name_empty: "Vorname darf nicht leer sein",
    last_name_empty: "Nachname darf nicht leer sein",
    first_name_invalid: "Vorname darf keine Zahlen oder @ enthalten",
    last_name_invalid: "Nachname darf keine Zahlen oder @ enthalten",
    email_empty: "E-Mail darf nicht leer sein",
    email_invalid: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
    phone_empty: "Telefon darf nicht leer sein",
    id_type_empty: "Bitte wählen Sie eine Ausweisart",
    id_number_empty: "Ausweisnummer darf nicht leer sein",
    bank_name_required: "Bitte geben Sie einen Banknamen ein.",
    bank_account_required: "Bitte geben Sie eine Bankkontonummer ein.",
    name_required: "Bitte geben Sie einen Namen ein.",
    verification_required: "Bitte schließen Sie zuerst die Verifizierung ab.",
    payment_failed: "Zahlung fehlgeschlagen, bitte versuchen Sie es erneut",
    payment_processing_failed: "Zahlungsverarbeitung fehlgeschlagen",
    google_pay_loading: "Google Pay wird noch geladen, bitte versuchen Sie es später erneut",

    // 结果页面
    payment_successful: "Zahlung erfolgreich",
    payment_failed_result: "Zahlung fehlgeschlagen",
    payment_processing: "Zahlung wird verarbeitet...",
    confirm: "Bestätigen",
    transaction_completed: "Transaktion abgeschlossen",
    transaction_failed: "Transaktion fehlgeschlagen",
    transaction_processing: "Transaktion wird verarbeitet",
    not_paid_in_time: "Sie haben nicht innerhalb der vorgegebenen Zeit bezahlt",
    transaction_confirm_time: "Transaktion wird voraussichtlich innerhalb von 3 Minuten bestätigt",
    view_on_browser: "Im Browser anzeigen",
    link_expired: "Entschuldigung, dieser Link wurde bereits verwendet",

    // 错误页面
    return: "Zurück",

    // 银行转账页面
    basic_information: "Grundlegende Informationen",
    bank_country: "Land der Bank",
    bank_account_currency: "Kontowährung",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Ihre Zahlungsdaten werden durch 128-Bit VeriSign SSL sicher verschlüsselt.",

    // SEPA 银行转账标签
    receiver_name: "Empfängername",
    iban: "IBAN",
    bic: "BIC",
    reference: "Verwendungszweck",
    reference_tip: "(Bitte verwenden Sie unbedingt den korrekten Verwendungszweck für die Überweisung, sonst schlägt die Überweisung fehl.)",

    // 支付方式名称
    pay_bank_card: "Bankkarte",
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
    pay_per_transfer: "PER-Überweisung",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Personalausweis (CC)",
    id_type_ce: "Ausländerausweis (CE)",
    id_type_tin: "Steueridentifikationsnummer (TIN)",
    id_type_pas: "Reisepass (PAS)",
    id_type_par: "Ausreisebescheinigung (PAR)",
    id_type_lmi: "Militärausweis (LMI)",

    // 卡片验证消息
    card_number_empty: "Kartennummer darf nicht leer sein",
    exp_date_empty: "Ablaufdatum darf nicht leer sein",
    cvv_empty: "CVV darf nicht leer sein",
    country_empty: "Land darf nicht leer sein",
    street_empty: "Straße darf nicht leer sein",
    city_empty: "Stadt darf nicht leer sein",
    state_empty: "Bundesland darf nicht leer sein",
    zip_empty: "Postleitzahl darf nicht leer sein",
    invalid_exp_date: "Ungültiges Ablaufdatum",
    invalid_cvv_format: "Ungültiges CVV-Format",
    invalid_first_name_format: "Ungültiges Vornamenformat",
    invalid_last_name_format: "Ungültiges Nachnamenformat",
    invalid_address_format: "Ungültiges Adressformat",
    invalid_email_format: "Ungültiges E-Mail-Format",
    invalid_phone_format: "Telefonnummer muss 6-15 Ziffern haben",
    invalid_zip_format: "Ungültiges Postleitzahlenformat",
    invalid_city_format: "Ungültiges Stadtformat",
    invalid_state_format: "Ungültiges Bundesland/Provinz-Format",

    // VnBankTransfer 组件
    bank_list: "Bankliste",
    more_banks: "Weitere Banken",
    collapse_list: "Liste einklappen",
    virtual_account: "Virtuelles Konto",

    // 组件适配通用
    loading: "Wird geladen...",
    please_wait: "Bitte warten",
    processing_request: "Ihre Anfrage wird bearbeitet",
    success: "Erfolgreich",
    failed: "Fehlgeschlagen",
    error: "Fehler",
    warning: "Warnung",
    info: "Information",
    completed: "Abgeschlossen",
    pending: "Ausstehend",
    cancelled: "Storniert",
    expired: "Abgelaufen",
    timeout: "Zeitüberschreitung",

    // 通用操作
    cancel: "Abbrechen",
    close: "Schließen",
    save: "Speichern",
    submit: "Absenden",
    delete: "Löschen",
    edit: "Bearbeiten",
    add: "Hinzufügen",
    remove: "Entfernen",
    search: "Suchen",
    filter: "Filtern",
    sort: "Sortieren",
    refresh: "Aktualisieren",
    retry: "Wiederholen",
    back: "Zurück",
    next: "Weiter",
    previous: "Zurück",
    continue: "Fortfahren",
    finish: "Fertigstellen",
    skip: "Überspringen",

    // 通用提示
    required_field: "Dieses Feld ist erforderlich",
    invalid_input: "Ungültige Eingabe",
    please_select: "Bitte auswählen",
    please_enter: "Bitte eingeben",
    no_data: "Keine Daten verfügbar",
    no_results: "Keine Ergebnisse gefunden",
    operation_success: "Vorgang erfolgreich",
    operation_failed: "Vorgang fehlgeschlagen",
    save_success: "Erfolgreich gespeichert",
    save_failed: "Speichern fehlgeschlagen",
    delete_success: "Erfolgreich gelöscht",
    delete_failed: "Löschen fehlgeschlagen",
    update_success: "Erfolgreich aktualisiert",
    update_failed: "Aktualisierung fehlgeschlagen",

    // 确认对话框
    confirm_delete: "Möchten Sie wirklich löschen?",
    confirm_cancel: "Möchten Sie wirklich abbrechen?",
    confirm_submit: "Möchten Sie wirklich absenden?",
    cannot_undo: "Diese Aktion kann nicht rückgängig gemacht werden",

    // 时间相关
    today: "Heute",
    yesterday: "Gestern",
    tomorrow: "Morgen",
    this_week: "Diese Woche",
    this_month: "Dieser Monat",
    last_week: "Letzte Woche",
    last_month: "Letzter Monat",

    // 数量单位
    total: "Gesamt",
    subtotal: "Zwischensumme",
    amount: "Betrag",
    quantity: "Menge",
    price: "Preis",
    discount: "Rabatt",
    tax: "Steuer",
    fee: "Gebühr",

    // 网络相关
    network_error: "Netzwerkfehler",
    connection_failed: "Verbindung fehlgeschlagen",
    request_timeout: "Anfrage-Zeitüberschreitung",
    server_error: "Serverfehler",
    please_check_network: "Bitte überprüfen Sie Ihre Netzwerkverbindung",

    // 表单验证
    too_short: "Zu kurz",
    too_long: "Zu lang",
    invalid_format: "Ungültiges Format",
    must_be_number: "Muss eine Zahl sein",
    must_be_positive: "Muss positiv sein",
    out_of_range: "Außerhalb des Bereichs",

    // 文件操作
    upload: "Hochladen",
    download: "Herunterladen",
    file: "Datei",
    image: "Bild",
    document: "Dokument",
    attachment: "Anhang",
    select_file: "Datei auswählen",
    file_too_large: "Datei ist zu groß",
    invalid_file_type: "Ungültiger Dateityp",
    upload_success: "Upload erfolgreich",
    upload_failed: "Upload fehlgeschlagen",

    // 分页
    page: "Seite",
    per_page: "Pro Seite",
    first_page: "Erste Seite",
    last_page: "Letzte Seite",
    showing: "Zeige",
    of: "von",
    items: "Einträge",

    // 状态标签
    active: "Aktiv",
    inactive: "Inaktiv",
    enabled: "Aktiviert",
    disabled: "Deaktiviert",
    online: "Online",
    offline: "Offline",
    available: "Verfügbar",
    unavailable: "Nicht verfügbar",
    in_stock: "Auf Lager",
    out_of_stock: "Nicht auf Lager",

    // 通知消息
    notification: "Benachrichtigung",
    message: "Nachricht",
    alert: "Warnung",
    reminder: "Erinnerung",
    new_message: "Neue Nachricht",
    no_notifications: "Keine Benachrichtigungen",
    mark_as_read: "Als gelesen markieren",
    mark_all_read: "Alle als gelesen markieren",

    // 权限相关
    permission_denied: "Zugriff verweigert",
    access_denied: "Zugang verweigert",
    unauthorized: "Nicht autorisiert",
    forbidden: "Verboten",
    not_found: "Nicht gefunden",
    page_not_found: "Seite nicht gefunden",

    // 数据操作
    view: "Ansehen",
    view_details: "Details ansehen",
    show_more: "Mehr anzeigen",
    show_less: "Weniger anzeigen",
    expand: "Erweitern",
    collapse: "Einklappen",
    select_all: "Alle auswählen",
    deselect_all: "Alle abwählen",
    clear: "Löschen",
    reset: "Zurücksetzen",
    apply: "Anwenden",

    // 导出导入
    export: "Exportieren",
    import: "Importieren",
    export_csv: "CSV exportieren",
    export_excel: "Excel exportieren",
    export_pdf: "PDF exportieren",
    print: "Drucken",

    // 其他常用
    yes: "Ja",
    no: "Nein",
    ok: "OK",
    done: "Fertig",
    all: "Alle",
    none: "Keine",
    other: "Sonstiges",
    optional: "Optional",
    required: "Erforderlich",
    default: "Standard",
    custom: "Benutzerdefiniert",
    auto: "Automatisch",
    manual: "Manuell"
  }
}
