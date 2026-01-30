export default {
  checkout: {
    // 左侧面板
    payment: "Plaćanje:",
    convert_into: "Pretvori u",
    security_info: "Vaše plaćanje je zaštićeno SSL enkripcijom",
    order_no: "Br. narudžbe",
    powered_by: "Powered by",
    terms: "Uvjeti",
    privacy: "Privatnost",

    // 支付方式
    payment_methods: "Načini plaćanja",

    // 银行卡信息
    bank_card_info: "Podaci o kartici",
    card_number: "Broj kartice",
    cvv: "CVV",
    cvv_tip: "CVV su posljednje 3 znamenke na poleđini vaše Visa, MasterCard ili JCB kartice.",
    what: "Što?",

    // 账单地址
    billing_address: "Adresa za naplatu",
    first_name: "Ime",
    last_name: "Prezime",
    country_or_region: "Država ili regija",
    street: "Ulica",
    city_town: "Grad",
    state_province: "Županija",
    zip_code: "Poštanski broj",
    email: "E-pošta",
    phone: "Telefon",

    // USDT支付
    network: "Mreža",
    qr_code: "QR kod",
    payment_completed: "Plaćanje završeno",
    usdt_notice_1: "Molimo šaljite USDT na ovu adresu samo putem TRC20. Novčići poslani na pogrešnu mrežu vjerojatno će biti zauvijek izgubljeni.",
    usdt_notice_2: "Može doći do kašnjenja od nekoliko minuta nakon prijenosa sredstava na blockchainu.",
    usdt_notice_3: "Molimo prenesite {amount} USDT na adresu u roku od 30 minuta",

    // SEPA/银行转账
    bank_details_title: "Koristite dolje navedene bankovne podatke za prijenos",
    receiving_account: "Račun primatelja",
    additional_info: "Dodatne informacije",
    sepa_notice_1: "Provjerite da se ime pošiljatelja podudara s vašim verificiranim KYC imenom.",
    sepa_notice_2: "Troškove prijenosa snosi pošiljatelj. Narudžba će biti potvrđena na temelju stvarno primljenog iznosa.",
    sepa_notice_3: "Prijenosi se obično završavaju u roku od 0-3 radna dana.",

    // 银行转账
    payment_account: "Račun za plaćanje",
    bank_name: "Naziv banke",
    bank_account_number: "Broj bankovnog računa",
    name: "Ime",
    transferred: "Preneseno",
    bank_transfer_notice: "Koristite svoj račun za plaćanje kako biste prenijeli novac na račun primatelja. Platforma ne prenosi novac automatski.",

    // PER Transfer
    per_transfer_info: "Informacije o PER prijenosu",
    identification_type: "Vrsta identifikacijskog dokumenta",
    id_number: "Identifikacijski broj",

    // 按钮
    make_payment: "IZVRŠI PLAĆANJE",
    processing: "Obrada...",

    // 提示信息
    payment_notice: "Zbog tečaja iznos prikazan na vašem izvodu može se malo razlikovati od stvarne cijene.",
    copy_success: "Kopirano",

    // 验证错误
    first_name_empty: "Ime ne može biti prazno",
    last_name_empty: "Prezime ne može biti prazno",
    first_name_invalid: "Ime ne može sadržavati brojeve ili znak @",
    last_name_invalid: "Prezime ne može sadržavati brojeve ili znak @",
    email_empty: "E-pošta ne može biti prazna",
    email_invalid: "Unesite valjanu adresu e-pošte",
    phone_empty: "Telefon ne može biti prazan",
    id_type_empty: "Odaberite vrstu identifikacijskog dokumenta",
    id_number_empty: "Identifikacijski broj ne može biti prazan",
    bank_name_required: "Unesite naziv banke.",
    bank_account_required: "Unesite broj bankovnog računa.",
    name_required: "Unesite ime.",
    verification_required: "Molimo prvo dovršite verifikaciju.",
    payment_failed: "Plaćanje nije uspjelo, pokušajte ponovno",
    payment_processing_failed: "Obrada plaćanja nije uspjela",
    google_pay_loading: "Google Pay se još učitava, pokušajte kasnije",

    // 结果页面
    payment_successful: "Plaćanje uspješno",
    payment_failed_result: "Plaćanje nije uspjelo",
    payment_processing: "Obrada plaćanja...",
    confirm: "Potvrdi",
    transaction_completed: "Transakcija završena",
    transaction_failed: "Transakcija nije uspjela",
    transaction_processing: "Obrada transakcije",
    not_paid_in_time: "Niste platili u zadanom roku",
    transaction_confirm_time: "Transakcija će biti potvrđena u roku od 3 minute",
    view_on_browser: "Prikaži u pregledniku",
    link_expired: "Žao nam je, ova poveznica je već korištena",

    // 错误页面
    return: "Natrag",

    // 银行转账页面
    basic_information: "Osnovne informacije",
    bank_country: "Država banke",
    bank_account_currency: "Valuta računa",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Vaši podaci o plaćanju bit će sigurno šifrirani 128-bitnim VeriSign SSL-om.",

    // SEPA 银行转账标签
    receiver_name: "Ime primatelja",
    iban: "IBAN",
    bic: "BIC",
    reference: "Poziv na broj",
    reference_tip: "(Molimo koristite ispravan poziv na broj za prijenos, inače prijenos neće uspjeti.)",

    // 支付方式名称
    pay_bank_card: "Bankovna kartica",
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
    pay_per_transfer: "PER prijenos",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Osobna iskaznica (CC)",
    id_type_ce: "Strana osobna iskaznica (CE)",
    id_type_tin: "Porezni identifikacijski broj (TIN)",
    id_type_pas: "Putovnica (PAS)",
    id_type_par: "Potvrda o odlasku (PAR)",
    id_type_lmi: "Vojna iskaznica (LMI)",

    // 卡片验证消息
    card_number_empty: "Broj kartice ne može biti prazan",
    exp_date_empty: "Datum isteka ne može biti prazan",
    cvv_empty: "CVV ne može biti prazan",
    country_empty: "Država ne može biti prazna",
    street_empty: "Ulica ne može biti prazna",
    city_empty: "Grad ne može biti prazan",
    state_empty: "Županija ne može biti prazna",
    zip_empty: "Poštanski broj ne može biti prazan",
    invalid_exp_date: "Nevažeći datum isteka",
    invalid_cvv_format: "Nevažeći format CVV-a",
    invalid_first_name_format: "Nevažeći format imena",
    invalid_last_name_format: "Nevažeći format prezimena",
    invalid_address_format: "Nevažeći format adrese",
    invalid_email_format: "Nevažeći format e-pošte",
    invalid_phone_format: "Broj telefona mora imati 6-15 znamenki",
    invalid_zip_format: "Nevažeći format poštanskog broja",
    invalid_city_format: "Nevažeći format grada",
    invalid_state_format: "Nevažeći format županije",

    // VnBankTransfer 组件
    bank_list: "Popis banaka",
    more_banks: "Više banaka",
    collapse_list: "Sažmi popis",
    virtual_account: "Virtualni račun",

    // 组件适配通用
    loading: "Učitavanje...",
    please_wait: "Molimo pričekajte",
    processing_request: "Obrada vašeg zahtjeva",
    success: "Uspjeh",
    failed: "Neuspjelo",
    error: "Greška",
    warning: "Upozorenje",
    info: "Informacija",
    completed: "Završeno",
    pending: "Na čekanju",
    cancelled: "Otkazano",
    expired: "Isteklo",
    timeout: "Isteklo vrijeme",

    // 通用操作
    cancel: "Odustani",
    close: "Zatvori",
    save: "Spremi",
    submit: "Pošalji",
    delete: "Izbriši",
    edit: "Uredi",
    add: "Dodaj",
    remove: "Ukloni",
    search: "Pretraži",
    filter: "Filtriraj",
    sort: "Sortiraj",
    refresh: "Osvježi",
    retry: "Pokušaj ponovno",
    back: "Natrag",
    next: "Sljedeće",
    previous: "Prethodno",
    continue: "Nastavi",
    finish: "Završi",
    skip: "Preskoči",

    // 通用提示
    required_field: "Ovo polje je obavezno",
    invalid_input: "Nevažeći unos",
    please_select: "Molimo odaberite",
    please_enter: "Molimo unesite",
    no_data: "Nema dostupnih podataka",
    no_results: "Nema rezultata",
    operation_success: "Operacija uspješna",
    operation_failed: "Operacija nije uspjela",
    save_success: "Uspješno spremljeno",
    save_failed: "Spremanje nije uspjelo",
    delete_success: "Uspješno izbrisano",
    delete_failed: "Brisanje nije uspjelo",
    update_success: "Uspješno ažurirano",
    update_failed: "Ažuriranje nije uspjelo",

    // 确认对话框
    confirm_delete: "Jeste li sigurni da želite izbrisati?",
    confirm_cancel: "Jeste li sigurni da želite odustati?",
    confirm_submit: "Jeste li sigurni da želite poslati?",
    cannot_undo: "Ova radnja se ne može poništiti",

    // 时间相关
    today: "Danas",
    yesterday: "Jučer",
    tomorrow: "Sutra",
    this_week: "Ovaj tjedan",
    this_month: "Ovaj mjesec",
    last_week: "Prošli tjedan",
    last_month: "Prošli mjesec",

    // 数量单位
    total: "Ukupno",
    subtotal: "Međuzbroj",
    amount: "Iznos",
    quantity: "Količina",
    price: "Cijena",
    discount: "Popust",
    tax: "Porez",
    fee: "Naknada",

    // 网络相关
    network_error: "Mrežna greška",
    connection_failed: "Povezivanje nije uspjelo",
    request_timeout: "Isteklo vrijeme zahtjeva",
    server_error: "Greška poslužitelja",
    please_check_network: "Molimo provjerite mrežnu vezu",

    // 表单验证
    too_short: "Prekratko",
    too_long: "Predugo",
    invalid_format: "Nevažeći format",
    must_be_number: "Mora biti broj",
    must_be_positive: "Mora biti pozitivno",
    out_of_range: "Izvan raspona",

    // 文件操作
    upload: "Učitaj",
    download: "Preuzmi",
    file: "Datoteka",
    image: "Slika",
    document: "Dokument",
    attachment: "Privitak",
    select_file: "Odaberi datoteku",
    file_too_large: "Datoteka je prevelika",
    invalid_file_type: "Nevažeća vrsta datoteke",
    upload_success: "Učitavanje uspješno",
    upload_failed: "Učitavanje nije uspjelo",

    // 分页
    page: "Stranica",
    per_page: "Po stranici",
    first_page: "Prva stranica",
    last_page: "Posljednja stranica",
    showing: "Prikazano",
    of: "od",
    items: "stavki",

    // 状态标签
    active: "Aktivno",
    inactive: "Neaktivno",
    enabled: "Omogućeno",
    disabled: "Onemogućeno",
    online: "Na mreži",
    offline: "Izvan mreže",
    available: "Dostupno",
    unavailable: "Nedostupno",
    in_stock: "Na zalihi",
    out_of_stock: "Nema na zalihi",

    // 通知消息
    notification: "Obavijest",
    message: "Poruka",
    alert: "Upozorenje",
    reminder: "Podsjetnik",
    new_message: "Nova poruka",
    no_notifications: "Nema obavijesti",
    mark_as_read: "Označi kao pročitano",
    mark_all_read: "Označi sve kao pročitano",

    // 权限相关
    permission_denied: "Pristup odbijen",
    access_denied: "Pristup odbijen",
    unauthorized: "Neovlašteno",
    forbidden: "Zabranjeno",
    not_found: "Nije pronađeno",
    page_not_found: "Stranica nije pronađena",

    // 数据操作
    view: "Prikaži",
    view_details: "Prikaži detalje",
    show_more: "Prikaži više",
    show_less: "Prikaži manje",
    expand: "Proširi",
    collapse: "Sažmi",
    select_all: "Odaberi sve",
    deselect_all: "Poništi odabir",
    clear: "Očisti",
    reset: "Vrati na početno",
    apply: "Primijeni",

    // 导出导入
    export: "Izvezi",
    import: "Uvezi",
    export_csv: "Izvezi CSV",
    export_excel: "Izvezi Excel",
    export_pdf: "Izvezi PDF",
    print: "Ispis",

    // 其他常用
    yes: "Da",
    no: "Ne",
    ok: "U redu",
    done: "Gotovo",
    all: "Sve",
    none: "Ništa",
    other: "Ostalo",
    optional: "Neobavezno",
    required: "Obavezno",
    default: "Zadano",
    custom: "Prilagođeno",
    auto: "Automatski",
    manual: "Ručno"
  }
}
