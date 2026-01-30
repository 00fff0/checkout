export default {
  checkout: {
    // 左侧面板
    payment: "Plată:",
    convert_into: "Convertește în",
    security_info: "Plata dumneavoastră este securizată cu criptare SSL",
    order_no: "Nr. comandă",
    powered_by: "Powered by",
    terms: "Termeni",
    privacy: "Confidențialitate",

    // 支付方式
    payment_methods: "Metode de plată",

    // 银行卡信息
    bank_card_info: "Informații card",
    card_number: "Număr card",
    cvv: "CVV",
    cvv_tip: "CVV-ul este format din ultimele 3 cifre de pe spatele cardului Visa, MasterCard sau JCB.",
    what: "Ce este?",

    // 账单地址
    billing_address: "Adresă de facturare",
    first_name: "Prenume",
    last_name: "Nume",
    country_or_region: "Țară sau regiune",
    street: "Stradă",
    city_town: "Oraș",
    state_province: "Județ",
    zip_code: "Cod poștal",
    email: "E-mail",
    phone: "Telefon",

    // USDT支付
    network: "Rețea",
    qr_code: "Cod QR",
    payment_completed: "Plată finalizată",
    usdt_notice_1: "Vă rugăm să trimiteți USDT doar la această adresă prin TRC20. Monedele trimise la rețeaua greșită vor fi probabil pierdute definitiv.",
    usdt_notice_2: "Poate exista o întârziere de câteva minute după transferul fondurilor pe blockchain.",
    usdt_notice_3: "Vă rugăm să transferați {amount} USDT la adresă în 30 de minute",

    // SEPA/银行转账
    bank_details_title: "Utilizați detaliile bancare de mai jos pentru a efectua transferul",
    receiving_account: "Cont beneficiar",
    additional_info: "Informații suplimentare",
    sepa_notice_1: "Asigurați-vă că numele expeditorului corespunde numelui dvs. verificat KYC.",
    sepa_notice_2: "Comisioanele de transfer sunt suportate de expeditor. Comanda va fi confirmată pe baza sumei efectiv primite.",
    sepa_notice_3: "Transferurile sunt de obicei finalizate în 0-3 zile lucrătoare.",

    // 银行转账
    payment_account: "Cont de plată",
    bank_name: "Numele băncii",
    bank_account_number: "Număr cont bancar",
    name: "Nume",
    transferred: "Transferat",
    bank_transfer_notice: "Vă rugăm să utilizați contul de plată pentru a transfera banii în contul beneficiar. Banii nu sunt transferați automat de platformă.",

    // PER Transfer
    per_transfer_info: "Informații transfer PER",
    identification_type: "Tip document de identitate",
    id_number: "Număr de identificare",

    // 按钮
    make_payment: "EFECTUEAZĂ PLATA",
    processing: "Se procesează...",

    // 提示信息
    payment_notice: "Din cauza cursului de schimb valutar, suma afișată pe extrasul de cont poate diferi ușor de prețul real.",
    copy_success: "Copiat cu succes",

    // 验证错误
    first_name_empty: "Prenumele nu poate fi gol",
    last_name_empty: "Numele nu poate fi gol",
    first_name_invalid: "Prenumele nu poate conține cifre sau simbolul @",
    last_name_invalid: "Numele nu poate conține cifre sau simbolul @",
    email_empty: "E-mailul nu poate fi gol",
    email_invalid: "Vă rugăm să introduceți o adresă de e-mail validă",
    phone_empty: "Telefonul nu poate fi gol",
    id_type_empty: "Selectați un tip de document de identitate",
    id_number_empty: "Numărul de identificare nu poate fi gol",
    bank_name_required: "Vă rugăm să introduceți numele băncii.",
    bank_account_required: "Vă rugăm să introduceți un număr de cont bancar.",
    name_required: "Vă rugăm să introduceți un nume.",
    verification_required: "Vă rugăm să finalizați mai întâi verificarea.",
    payment_failed: "Plata a eșuat, vă rugăm să încercați din nou",
    payment_processing_failed: "Procesarea plății a eșuat",
    google_pay_loading: "Google Pay încă se încarcă, vă rugăm să încercați mai târziu",

    // 结果页面
    payment_successful: "Plată reușită",
    payment_failed_result: "Plată eșuată",
    payment_processing: "Se procesează plata...",
    confirm: "Confirmă",
    transaction_completed: "Tranzacție finalizată",
    transaction_failed: "Tranzacție eșuată",
    transaction_processing: "Tranzacție în procesare",
    not_paid_in_time: "Nu ați plătit în timpul specificat",
    transaction_confirm_time: "Tranzacția se așteaptă să fie confirmată în 3 minute",
    view_on_browser: "Vizualizați în browser",
    link_expired: "Ne pare rău, acest link a fost deja utilizat",

    // 错误页面
    return: "Înapoi",

    // 银行转账页面
    basic_information: "Informații de bază",
    bank_country: "Țara băncii",
    bank_account_currency: "Moneda contului",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Detaliile plății dvs. vor fi criptate în siguranță prin SSL VeriSign pe 128 de biți.",

    // SEPA 银行转账标签
    receiver_name: "Numele beneficiarului",
    iban: "IBAN",
    bic: "BIC",
    reference: "Referință",
    reference_tip: "(Vă rugăm să vă asigurați că utilizați codul de referință corect pentru transfer, altfel transferul va eșua.)",

    // 支付方式名称
    pay_bank_card: "Card bancar",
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
    pay_per_transfer: "Transfer PER",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Carte de identitate (CC)",
    id_type_ce: "Carte de identitate străin (CE)",
    id_type_tin: "Cod de identificare fiscală (TIN)",
    id_type_pas: "Pașaport (PAS)",
    id_type_par: "Certificat de plecare (PAR)",
    id_type_lmi: "Legitimație militară (LMI)",

    // 卡片验证消息
    card_number_empty: "Numărul cardului nu poate fi gol",
    exp_date_empty: "Data de expirare nu poate fi goală",
    cvv_empty: "CVV nu poate fi gol",
    country_empty: "Țara nu poate fi goală",
    street_empty: "Strada nu poate fi goală",
    city_empty: "Orașul nu poate fi gol",
    state_empty: "Județul nu poate fi gol",
    zip_empty: "Codul poștal nu poate fi gol",
    invalid_exp_date: "Dată de expirare invalidă",
    invalid_cvv_format: "Format CVV invalid",
    invalid_first_name_format: "Format prenume invalid",
    invalid_last_name_format: "Format nume invalid",
    invalid_address_format: "Format adresă invalid",
    invalid_email_format: "Format e-mail invalid",
    invalid_phone_format: "Numărul de telefon trebuie să aibă 6-15 cifre",
    invalid_zip_format: "Format cod poștal invalid",
    invalid_city_format: "Format oraș invalid",
    invalid_state_format: "Format județ invalid",

    // VnBankTransfer 组件
    bank_list: "Lista băncilor",
    more_banks: "Mai multe bănci",
    collapse_list: "Restrângeți lista",
    virtual_account: "Cont virtual",

    // 组件适配通用
    loading: "Se încarcă...",
    please_wait: "Vă rugăm așteptați",
    processing_request: "Se procesează cererea",
    success: "Succes",
    failed: "Eșuat",
    error: "Eroare",
    warning: "Avertisment",
    info: "Informație",
    completed: "Finalizat",
    pending: "În așteptare",
    cancelled: "Anulat",
    expired: "Expirat",
    timeout: "Timp expirat",

    // 通用操作
    cancel: "Anulează",
    close: "Închide",
    save: "Salvează",
    submit: "Trimite",
    delete: "Șterge",
    edit: "Editează",
    add: "Adaugă",
    remove: "Elimină",
    search: "Caută",
    filter: "Filtrează",
    sort: "Sortează",
    refresh: "Reîmprospătează",
    retry: "Reîncearcă",
    back: "Înapoi",
    next: "Următorul",
    previous: "Anterior",
    continue: "Continuă",
    finish: "Finalizează",
    skip: "Sari peste",

    // 通用提示
    required_field: "Acest câmp este obligatoriu",
    invalid_input: "Intrare invalidă",
    please_select: "Vă rugăm selectați",
    please_enter: "Vă rugăm introduceți",
    no_data: "Nu există date disponibile",
    no_results: "Nu s-au găsit rezultate",
    operation_success: "Operațiune reușită",
    operation_failed: "Operațiune eșuată",
    save_success: "Salvat cu succes",
    save_failed: "Salvare eșuată",
    delete_success: "Șters cu succes",
    delete_failed: "Ștergere eșuată",
    update_success: "Actualizat cu succes",
    update_failed: "Actualizare eșuată",

    // 确认对话框
    confirm_delete: "Sigur doriți să ștergeți?",
    confirm_cancel: "Sigur doriți să anulați?",
    confirm_submit: "Sigur doriți să trimiteți?",
    cannot_undo: "Această acțiune nu poate fi anulată",

    // 时间相关
    today: "Astăzi",
    yesterday: "Ieri",
    tomorrow: "Mâine",
    this_week: "Săptămâna aceasta",
    this_month: "Luna aceasta",
    last_week: "Săptămâna trecută",
    last_month: "Luna trecută",

    // 数量单位
    total: "Total",
    subtotal: "Subtotal",
    amount: "Sumă",
    quantity: "Cantitate",
    price: "Preț",
    discount: "Reducere",
    tax: "Taxă",
    fee: "Comision",

    // 网络相关
    network_error: "Eroare de rețea",
    connection_failed: "Conexiune eșuată",
    request_timeout: "Timp de așteptare expirat",
    server_error: "Eroare de server",
    please_check_network: "Vă rugăm verificați conexiunea la rețea",

    // 表单验证
    too_short: "Prea scurt",
    too_long: "Prea lung",
    invalid_format: "Format invalid",
    must_be_number: "Trebuie să fie un număr",
    must_be_positive: "Trebuie să fie pozitiv",
    out_of_range: "În afara intervalului",

    // 文件操作
    upload: "Încarcă",
    download: "Descarcă",
    file: "Fișier",
    image: "Imagine",
    document: "Document",
    attachment: "Atașament",
    select_file: "Selectează fișier",
    file_too_large: "Fișierul este prea mare",
    invalid_file_type: "Tip de fișier invalid",
    upload_success: "Încărcare reușită",
    upload_failed: "Încărcare eșuată",

    // 分页
    page: "Pagină",
    per_page: "Pe pagină",
    first_page: "Prima pagină",
    last_page: "Ultima pagină",
    showing: "Se afișează",
    of: "din",
    items: "elemente",

    // 状态标签
    active: "Activ",
    inactive: "Inactiv",
    enabled: "Activat",
    disabled: "Dezactivat",
    online: "Online",
    offline: "Offline",
    available: "Disponibil",
    unavailable: "Indisponibil",
    in_stock: "În stoc",
    out_of_stock: "Stoc epuizat",

    // 通知消息
    notification: "Notificare",
    message: "Mesaj",
    alert: "Alertă",
    reminder: "Memento",
    new_message: "Mesaj nou",
    no_notifications: "Nicio notificare",
    mark_as_read: "Marchează ca citit",
    mark_all_read: "Marchează toate ca citite",

    // 权限相关
    permission_denied: "Permisiune refuzată",
    access_denied: "Acces refuzat",
    unauthorized: "Neautorizat",
    forbidden: "Interzis",
    not_found: "Nu a fost găsit",
    page_not_found: "Pagină negăsită",

    // 数据操作
    view: "Vizualizează",
    view_details: "Vezi detalii",
    show_more: "Arată mai mult",
    show_less: "Arată mai puțin",
    expand: "Extinde",
    collapse: "Restrânge",
    select_all: "Selectează tot",
    deselect_all: "Deselectează tot",
    clear: "Șterge",
    reset: "Resetează",
    apply: "Aplică",

    // 导出导入
    export: "Exportă",
    import: "Importă",
    export_csv: "Exportă CSV",
    export_excel: "Exportă Excel",
    export_pdf: "Exportă PDF",
    print: "Tipărește",

    // 其他常用
    yes: "Da",
    no: "Nu",
    ok: "OK",
    done: "Gata",
    all: "Toate",
    none: "Niciunul",
    other: "Altul",
    optional: "Opțional",
    required: "Obligatoriu",
    default: "Implicit",
    custom: "Personalizat",
    auto: "Automat",
    manual: "Manual"
  }
}
