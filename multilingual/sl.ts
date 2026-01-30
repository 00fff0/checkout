export default {
  checkout: {
    // 左侧面板
    payment: "Plačilo:",
    convert_into: "Pretvori v",
    security_info: "Vaše plačilo je zaščiteno s SSL šifriranjem",
    order_no: "Št. naročila",
    powered_by: "Powered by",
    terms: "Pogoji",
    privacy: "Zasebnost",

    // 支付方式
    payment_methods: "Načini plačila",

    // 银行卡信息
    bank_card_info: "Podatki o kartici",
    card_number: "Številka kartice",
    cvv: "CVV",
    cvv_tip: "CVV so zadnje 3 številke na hrbtni strani vaše kartice Visa, MasterCard ali JCB.",
    what: "Kaj?",

    // 账单地址
    billing_address: "Naslov za račun",
    first_name: "Ime",
    last_name: "Priimek",
    country_or_region: "Država ali regija",
    street: "Ulica",
    city_town: "Mesto",
    state_province: "Regija",
    zip_code: "Poštna številka",
    email: "E-pošta",
    phone: "Telefon",

    // USDT支付
    network: "Omrežje",
    qr_code: "QR koda",
    payment_completed: "Plačilo zaključeno",
    usdt_notice_1: "Prosimo, pošljite USDT na ta naslov samo prek TRC20. Kovanci, poslani v napačno omrežje, bodo verjetno za vedno izgubljeni.",
    usdt_notice_2: "Po prenosu sredstev na verigi blokov lahko pride do zakasnitve nekaj minut.",
    usdt_notice_3: "Prosimo, prenesite {amount} USDT na naslov v 30 minutah",

    // SEPA/银行转账
    bank_details_title: "Za nakazilo uporabite spodnje bančne podatke",
    receiving_account: "Prejemniški račun",
    additional_info: "Dodatne informacije",
    sepa_notice_1: "Prepričajte se, da se ime pošiljatelja ujema z vašim preverjenim KYC imenom.",
    sepa_notice_2: "Stroške prenosa nosi pošiljatelj. Naročilo bo potrjeno na podlagi dejansko prejetega zneska.",
    sepa_notice_3: "Prenosi so običajno zaključeni v 0-3 delovnih dneh.",

    // 银行转账
    payment_account: "Plačilni račun",
    bank_name: "Ime banke",
    bank_account_number: "Številka bančnega računa",
    name: "Ime",
    transferred: "Preneseno",
    bank_transfer_notice: "Uporabite svoj plačilni račun za prenos denarja na prejemniški račun. Platforma ne prenese denarja samodejno.",

    // PER Transfer
    per_transfer_info: "Informacije o prenosu PER",
    identification_type: "Vrsta dokumenta",
    id_number: "Identifikacijska številka",

    // 按钮
    make_payment: "IZVEDI PLAČILO",
    processing: "Obdelava...",

    // 提示信息
    payment_notice: "Zaradi menjalnega tečaja se lahko znesek na vašem izpisku nekoliko razlikuje od dejanske cene.",
    copy_success: "Kopirano",

    // 验证错误
    first_name_empty: "Ime ne sme biti prazno",
    last_name_empty: "Priimek ne sme biti prazen",
    first_name_invalid: "Ime ne sme vsebovati številk ali znaka @",
    last_name_invalid: "Priimek ne sme vsebovati številk ali znaka @",
    email_empty: "E-pošta ne sme biti prazna",
    email_invalid: "Vnesite veljaven e-poštni naslov",
    phone_empty: "Telefon ne sme biti prazen",
    id_type_empty: "Izberite vrsto dokumenta",
    id_number_empty: "Identifikacijska številka ne sme biti prazna",
    bank_name_required: "Vnesite ime banke.",
    bank_account_required: "Vnesite številko bančnega računa.",
    name_required: "Vnesite ime.",
    verification_required: "Najprej dokončajte preverjanje.",
    payment_failed: "Plačilo ni uspelo, poskusite znova",
    payment_processing_failed: "Obdelava plačila ni uspela",
    google_pay_loading: "Google Pay se še nalaga, poskusite kasneje",

    // 结果页面
    payment_successful: "Plačilo uspešno",
    payment_failed_result: "Plačilo ni uspelo",
    payment_processing: "Obdelava plačila...",
    confirm: "Potrdi",
    transaction_completed: "Transakcija zaključena",
    transaction_failed: "Transakcija ni uspela",
    transaction_processing: "Obdelava transakcije",
    not_paid_in_time: "Niste plačali v določenem času",
    transaction_confirm_time: "Transakcija bo predvidoma potrjena v 3 minutah",
    view_on_browser: "Prikaži v brskalniku",
    link_expired: "Oprostite, ta povezava je bila že uporabljena",

    // 错误页面
    return: "Nazaj",

    // 银行转账页面
    basic_information: "Osnovne informacije",
    bank_country: "Država banke",
    bank_account_currency: "Valuta računa",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Vaši plačilni podatki bodo varno šifrirani s 128-bitnim VeriSign SSL.",

    // SEPA 银行转账标签
    receiver_name: "Ime prejemnika",
    iban: "IBAN",
    bic: "BIC",
    reference: "Referenca",
    reference_tip: "(Prepričajte se, da za prenos uporabite pravilno referenco, sicer prenos ne bo uspel.)",

    // 支付方式名称
    pay_bank_card: "Bančna kartica",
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
    pay_per_transfer: "Prenos PER",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Osebna izkaznica (CC)",
    id_type_ce: "Tujska osebna izkaznica (CE)",
    id_type_tin: "Davčna številka (TIN)",
    id_type_pas: "Potni list (PAS)",
    id_type_par: "Potrdilo o odhodu (PAR)",
    id_type_lmi: "Vojaška izkaznica (LMI)",

    // 卡片验证消息
    card_number_empty: "Številka kartice ne sme biti prazna",
    exp_date_empty: "Datum veljavnosti ne sme biti prazen",
    cvv_empty: "CVV ne sme biti prazen",
    country_empty: "Država ne sme biti prazna",
    street_empty: "Ulica ne sme biti prazna",
    city_empty: "Mesto ne sme biti prazno",
    state_empty: "Regija ne sme biti prazna",
    zip_empty: "Poštna številka ne sme biti prazna",
    invalid_exp_date: "Neveljaven datum veljavnosti",
    invalid_cvv_format: "Neveljaven format CVV",
    invalid_first_name_format: "Neveljavna oblika imena",
    invalid_last_name_format: "Neveljavna oblika priimka",
    invalid_address_format: "Neveljaven format naslova",
    invalid_email_format: "Neveljaven format e-pošte",
    invalid_phone_format: "Telefonska številka mora imeti 6-15 števk",
    invalid_zip_format: "Neveljaven format poštne številke",
    invalid_city_format: "Neveljavna oblika mesta",
    invalid_state_format: "Neveljavna oblika regije",

    // VnBankTransfer 组件
    bank_list: "Seznam bank",
    more_banks: "Več bank",
    collapse_list: "Strni seznam",
    virtual_account: "Virtualni račun",

    // 组件适配通用
    loading: "Nalaganje...",
    please_wait: "Prosimo počakajte",
    processing_request: "Obdelava vaše zahteve",
    success: "Uspeh",
    failed: "Ni uspelo",
    error: "Napaka",
    warning: "Opozorilo",
    info: "Informacija",
    completed: "Zaključeno",
    pending: "V čakanju",
    cancelled: "Preklicano",
    expired: "Poteklo",
    timeout: "Časovna omejitev",

    // 通用操作
    cancel: "Prekliči",
    close: "Zapri",
    save: "Shrani",
    submit: "Pošlji",
    delete: "Izbriši",
    edit: "Uredi",
    add: "Dodaj",
    remove: "Odstrani",
    search: "Iskanje",
    filter: "Filtriraj",
    sort: "Razvrsti",
    refresh: "Osveži",
    retry: "Poskusi znova",
    back: "Nazaj",
    next: "Naprej",
    previous: "Prejšnje",
    continue: "Nadaljuj",
    finish: "Zaključi",
    skip: "Preskoči",

    // 通用提示
    required_field: "To polje je obvezno",
    invalid_input: "Neveljaven vnos",
    please_select: "Prosimo izberite",
    please_enter: "Prosimo vnesite",
    no_data: "Ni podatkov",
    no_results: "Ni rezultatov",
    operation_success: "Operacija uspešna",
    operation_failed: "Operacija ni uspela",
    save_success: "Uspešno shranjeno",
    save_failed: "Shranjevanje ni uspelo",
    delete_success: "Uspešno izbrisano",
    delete_failed: "Brisanje ni uspelo",
    update_success: "Uspešno posodobljeno",
    update_failed: "Posodobitev ni uspela",

    // 确认对话框
    confirm_delete: "Ali ste prepričani, da želite izbrisati?",
    confirm_cancel: "Ali ste prepričani, da želite preklicati?",
    confirm_submit: "Ali ste prepričani, da želite poslati?",
    cannot_undo: "Tega dejanja ni mogoče razveljaviti",

    // 时间相关
    today: "Danes",
    yesterday: "Včeraj",
    tomorrow: "Jutri",
    this_week: "Ta teden",
    this_month: "Ta mesec",
    last_week: "Prejšnji teden",
    last_month: "Prejšnji mesec",

    // 数量单位
    total: "Skupaj",
    subtotal: "Vmesna vsota",
    amount: "Znesek",
    quantity: "Količina",
    price: "Cena",
    discount: "Popust",
    tax: "Davek",
    fee: "Provizija",

    // 网络相关
    network_error: "Napaka omrežja",
    connection_failed: "Povezava ni uspela",
    request_timeout: "Časovna omejitev zahteve",
    server_error: "Napaka strežnika",
    please_check_network: "Preverite omrežno povezavo",

    // 表单验证
    too_short: "Prekratko",
    too_long: "Predolgo",
    invalid_format: "Neveljaven format",
    must_be_number: "Mora biti številka",
    must_be_positive: "Mora biti pozitivno",
    out_of_range: "Izven obsega",

    // 文件操作
    upload: "Naloži",
    download: "Prenesi",
    file: "Datoteka",
    image: "Slika",
    document: "Dokument",
    attachment: "Priponka",
    select_file: "Izberi datoteko",
    file_too_large: "Datoteka je prevelika",
    invalid_file_type: "Neveljaven tip datoteke",
    upload_success: "Nalaganje uspešno",
    upload_failed: "Nalaganje ni uspelo",

    // 分页
    page: "Stran",
    per_page: "Na stran",
    first_page: "Prva stran",
    last_page: "Zadnja stran",
    showing: "Prikazano",
    of: "od",
    items: "elementov",

    // 状态标签
    active: "Aktivno",
    inactive: "Neaktivno",
    enabled: "Omogočeno",
    disabled: "Onemogočeno",
    online: "Na spletu",
    offline: "Brez povezave",
    available: "Na voljo",
    unavailable: "Ni na voljo",
    in_stock: "Na zalogi",
    out_of_stock: "Ni na zalogi",

    // 通知消息
    notification: "Obvestilo",
    message: "Sporočilo",
    alert: "Opozorilo",
    reminder: "Opomnik",
    new_message: "Novo sporočilo",
    no_notifications: "Ni obvestil",
    mark_as_read: "Označi kot prebrano",
    mark_all_read: "Označi vse kot prebrano",

    // 权限相关
    permission_denied: "Dovoljenje zavrnjeno",
    access_denied: "Dostop zavrnjen",
    unauthorized: "Nepooblaščeno",
    forbidden: "Prepovedano",
    not_found: "Ni najdeno",
    page_not_found: "Stran ni najdena",

    // 数据操作
    view: "Ogled",
    view_details: "Ogled podrobnosti",
    show_more: "Prikaži več",
    show_less: "Prikaži manj",
    expand: "Razširi",
    collapse: "Strni",
    select_all: "Izberi vse",
    deselect_all: "Počisti izbor",
    clear: "Počisti",
    reset: "Ponastavi",
    apply: "Uporabi",

    // 导出导入
    export: "Izvozi",
    import: "Uvozi",
    export_csv: "Izvozi CSV",
    export_excel: "Izvozi Excel",
    export_pdf: "Izvozi PDF",
    print: "Natisni",

    // 其他常用
    yes: "Da",
    no: "Ne",
    ok: "V redu",
    done: "Končano",
    all: "Vse",
    none: "Nič",
    other: "Drugo",
    optional: "Neobvezno",
    required: "Obvezno",
    default: "Privzeto",
    custom: "Po meri",
    auto: "Samodejno",
    manual: "Ročno"
  }
}
