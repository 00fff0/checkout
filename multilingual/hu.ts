export default {
  checkout: {
    // 左侧面板
    payment: "Fizetés:",
    convert_into: "Átváltás",
    security_info: "Fizetése SSL titkosítással védett",
    order_no: "Rendelésszám",
    powered_by: "Powered by",
    terms: "Feltételek",
    privacy: "Adatvédelem",

    // 支付方式
    payment_methods: "Fizetési módok",

    // 银行卡信息
    bank_card_info: "Kártyaadatok",
    card_number: "Kártyaszám",
    cvv: "CVV",
    cvv_tip: "A CVV a Visa, MasterCard vagy JCB kártyája hátoldalán található utolsó 3 számjegy.",
    what: "Mi ez?",

    // 账单地址
    billing_address: "Számlázási cím",
    first_name: "Keresztnév",
    last_name: "Vezetéknév",
    country_or_region: "Ország vagy régió",
    street: "Utca",
    city_town: "Város",
    state_province: "Megye",
    zip_code: "Irányítószám",
    email: "E-mail",
    phone: "Telefon",

    // USDT支付
    network: "Hálózat",
    qr_code: "QR-kód",
    payment_completed: "Fizetés befejezve",
    usdt_notice_1: "Kérjük, csak TRC20 hálózaton keresztül küldjön USDT-t erre a címre. A rossz hálózatra küldött érmék valószínűleg véglegesen elvesznek.",
    usdt_notice_2: "A blokkláncon történő átutalás után néhány perces késés előfordulhat.",
    usdt_notice_3: "Kérjük, utaljon {amount} USDT-t a címre 30 percen belül",

    // SEPA/银行转账
    bank_details_title: "Az átutaláshoz használja az alábbi bankadatokat",
    receiving_account: "Fogadó számla",
    additional_info: "További információk",
    sepa_notice_1: "Győződjön meg arról, hogy a küldő neve megegyezik az ellenőrzött KYC-nevével.",
    sepa_notice_2: "Az átutalási díjakat a küldő viseli. A megrendelés a ténylegesen beérkezett összeg alapján kerül megerősítésre.",
    sepa_notice_3: "Az átutalások általában 0-3 munkanapon belül teljesülnek.",

    // 银行转账
    payment_account: "Fizetési számla",
    bank_name: "Bank neve",
    bank_account_number: "Bankszámlaszám",
    name: "Név",
    transferred: "Átutalva",
    bank_transfer_notice: "Kérjük, használja fizetési számláját a pénz átutalásához a fogadó számlára. A platform nem utalja át automatikusan a pénzt.",

    // PER Transfer
    per_transfer_info: "PER-átutalás információk",
    identification_type: "Azonosító típusa",
    id_number: "Azonosító szám",

    // 按钮
    make_payment: "FIZETÉS",
    processing: "Feldolgozás...",

    // 提示信息
    payment_notice: "Az árfolyam-ingadozások miatt a számlakivonaton megjelenő összeg kissé eltérhet a tényleges ártól.",
    copy_success: "Másolás sikeres",

    // 验证错误
    first_name_empty: "Keresztnév nem lehet üres",
    last_name_empty: "Vezetéknév nem lehet üres",
    first_name_invalid: "Keresztnév nem tartalmazhat számokat vagy @ jelet",
    last_name_invalid: "Vezetéknév nem tartalmazhat számokat vagy @ jelet",
    email_empty: "E-mail nem lehet üres",
    email_invalid: "Kérjük, adjon meg érvényes e-mail címet",
    phone_empty: "Telefon nem lehet üres",
    id_type_empty: "Válasszon azonosító típust",
    id_number_empty: "Azonosító szám nem lehet üres",
    bank_name_required: "Kérjük, adja meg a bank nevét.",
    bank_account_required: "Kérjük, adja meg a bankszámlaszámot.",
    name_required: "Kérjük, adjon meg egy nevet.",
    verification_required: "Kérjük, először végezze el az ellenőrzést.",
    payment_failed: "A fizetés sikertelen, kérjük, próbálja újra",
    payment_processing_failed: "A fizetés feldolgozása sikertelen",
    google_pay_loading: "A Google Pay még tölt, kérjük, próbálja meg később",

    // 结果页面
    payment_successful: "Fizetés sikeres",
    payment_failed_result: "Fizetés sikertelen",
    payment_processing: "Fizetés feldolgozása...",
    confirm: "Megerősítés",
    transaction_completed: "Tranzakció befejezve",
    transaction_failed: "Tranzakció sikertelen",
    transaction_processing: "Tranzakció feldolgozása",
    not_paid_in_time: "Nem fizetett a megadott időn belül",
    transaction_confirm_time: "A tranzakció várhatóan 3 percen belül megerősítésre kerül",
    view_on_browser: "Megtekintés böngészőben",
    link_expired: "Sajnáljuk, ez a link már használatban volt",

    // 错误页面
    return: "Vissza",

    // 银行转账页面
    basic_information: "Alapvető információk",
    bank_country: "Bank országa",
    bank_account_currency: "Számla pénzneme",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Fizetési adatait 128 bites VeriSign SSL biztonságosan titkosítja.",

    // SEPA 银行转账标签
    receiver_name: "Kedvezményezett neve",
    iban: "IBAN",
    bic: "BIC",
    reference: "Közlemény",
    reference_tip: "(Kérjük, ügyeljen a helyes közlemény használatára az átutalásnál, különben az átutalás sikertelen lesz.)",

    // 支付方式名称
    pay_bank_card: "Bankkártya",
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
    pay_per_transfer: "PER-átutalás",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Személyi igazolvány (CC)",
    id_type_ce: "Külföldi személyi igazolvány (CE)",
    id_type_tin: "Adóazonosító (TIN)",
    id_type_pas: "Útlevél (PAS)",
    id_type_par: "Kiutazási igazolás (PAR)",
    id_type_lmi: "Katonai igazolvány (LMI)",

    // 卡片验证消息
    card_number_empty: "Kártyaszám nem lehet üres",
    exp_date_empty: "Lejárati dátum nem lehet üres",
    cvv_empty: "CVV nem lehet üres",
    country_empty: "Ország nem lehet üres",
    street_empty: "Utca nem lehet üres",
    city_empty: "Város nem lehet üres",
    state_empty: "Megye nem lehet üres",
    zip_empty: "Irányítószám nem lehet üres",
    invalid_exp_date: "Érvénytelen lejárati dátum",
    invalid_cvv_format: "Érvénytelen CVV formátum",
    invalid_first_name_format: "Érvénytelen keresztnév formátum",
    invalid_last_name_format: "Érvénytelen vezetéknév formátum",
    invalid_address_format: "Érvénytelen cím formátum",
    invalid_email_format: "Érvénytelen e-mail formátum",
    invalid_phone_format: "A telefonszámnak 6-15 számjegyből kell állnia",
    invalid_zip_format: "Érvénytelen irányítószám formátum",
    invalid_city_format: "Érvénytelen város formátum",
    invalid_state_format: "Érvénytelen megye formátum",

    // VnBankTransfer 组件
    bank_list: "Banklista",
    more_banks: "További bankok",
    collapse_list: "Lista összecsukása",
    virtual_account: "Virtuális számla",

    // 组件适配通用
    loading: "Betöltés...",
    please_wait: "Kérjük, várjon",
    processing_request: "Kérés feldolgozása",
    success: "Sikeres",
    failed: "Sikertelen",
    error: "Hiba",
    warning: "Figyelmeztetés",
    info: "Információ",
    completed: "Befejezve",
    pending: "Függőben",
    cancelled: "Visszavonva",
    expired: "Lejárt",
    timeout: "Időtúllépés",

    // 通用操作
    cancel: "Mégse",
    close: "Bezárás",
    save: "Mentés",
    submit: "Küldés",
    delete: "Törlés",
    edit: "Szerkesztés",
    add: "Hozzáadás",
    remove: "Eltávolítás",
    search: "Keresés",
    filter: "Szűrés",
    sort: "Rendezés",
    refresh: "Frissítés",
    retry: "Újra",
    back: "Vissza",
    next: "Következő",
    previous: "Előző",
    continue: "Folytatás",
    finish: "Befejezés",
    skip: "Kihagyás",

    // 通用提示
    required_field: "Ez a mező kötelező",
    invalid_input: "Érvénytelen bemenet",
    please_select: "Kérjük, válasszon",
    please_enter: "Kérjük, adja meg",
    no_data: "Nincs adat",
    no_results: "Nincs találat",
    operation_success: "Művelet sikeres",
    operation_failed: "Művelet sikertelen",
    save_success: "Sikeresen mentve",
    save_failed: "Mentés sikertelen",
    delete_success: "Sikeresen törölve",
    delete_failed: "Törlés sikertelen",
    update_success: "Sikeresen frissítve",
    update_failed: "Frissítés sikertelen",

    // 确认对话框
    confirm_delete: "Biztosan törölni szeretné?",
    confirm_cancel: "Biztosan vissza szeretné vonni?",
    confirm_submit: "Biztosan el szeretné küldeni?",
    cannot_undo: "Ez a művelet nem vonható vissza",

    // 时间相关
    today: "Ma",
    yesterday: "Tegnap",
    tomorrow: "Holnap",
    this_week: "Ezen a héten",
    this_month: "Ebben a hónapban",
    last_week: "Múlt héten",
    last_month: "Múlt hónapban",

    // 数量单位
    total: "Összesen",
    subtotal: "Részösszeg",
    amount: "Összeg",
    quantity: "Mennyiség",
    price: "Ár",
    discount: "Kedvezmény",
    tax: "Adó",
    fee: "Díj",

    // 网络相关
    network_error: "Hálózati hiba",
    connection_failed: "Kapcsolat sikertelen",
    request_timeout: "Kérés időtúllépés",
    server_error: "Szerverhiba",
    please_check_network: "Kérjük, ellenőrizze a hálózati kapcsolatot",

    // 表单验证
    too_short: "Túl rövid",
    too_long: "Túl hosszú",
    invalid_format: "Érvénytelen formátum",
    must_be_number: "Számnak kell lennie",
    must_be_positive: "Pozitívnak kell lennie",
    out_of_range: "Tartományon kívül",

    // 文件操作
    upload: "Feltöltés",
    download: "Letöltés",
    file: "Fájl",
    image: "Kép",
    document: "Dokumentum",
    attachment: "Melléklet",
    select_file: "Fájl kiválasztása",
    file_too_large: "A fájl túl nagy",
    invalid_file_type: "Érvénytelen fájltípus",
    upload_success: "Feltöltés sikeres",
    upload_failed: "Feltöltés sikertelen",

    // 分页
    page: "Oldal",
    per_page: "Oldalanként",
    first_page: "Első oldal",
    last_page: "Utolsó oldal",
    showing: "Megjelenítés",
    of: "/",
    items: "elem",

    // 状态标签
    active: "Aktív",
    inactive: "Inaktív",
    enabled: "Engedélyezve",
    disabled: "Letiltva",
    online: "Online",
    offline: "Offline",
    available: "Elérhető",
    unavailable: "Nem elérhető",
    in_stock: "Raktáron",
    out_of_stock: "Nincs raktáron",

    // 通知消息
    notification: "Értesítés",
    message: "Üzenet",
    alert: "Figyelmeztetés",
    reminder: "Emlékeztető",
    new_message: "Új üzenet",
    no_notifications: "Nincs értesítés",
    mark_as_read: "Megjelölés olvasottként",
    mark_all_read: "Mind olvasottként jelölése",

    // 权限相关
    permission_denied: "Engedély megtagadva",
    access_denied: "Hozzáférés megtagadva",
    unauthorized: "Jogosulatlan",
    forbidden: "Tiltott",
    not_found: "Nem található",
    page_not_found: "Oldal nem található",

    // 数据操作
    view: "Megtekintés",
    view_details: "Részletek megtekintése",
    show_more: "Továbbiak mutatása",
    show_less: "Kevesebb mutatása",
    expand: "Kibontás",
    collapse: "Összecsukás",
    select_all: "Összes kijelölése",
    deselect_all: "Kijelölés megszüntetése",
    clear: "Törlés",
    reset: "Visszaállítás",
    apply: "Alkalmaz",

    // 导出导入
    export: "Exportálás",
    import: "Importálás",
    export_csv: "CSV exportálás",
    export_excel: "Excel exportálás",
    export_pdf: "PDF exportálás",
    print: "Nyomtatás",

    // 其他常用
    yes: "Igen",
    no: "Nem",
    ok: "OK",
    done: "Kész",
    all: "Összes",
    none: "Egyik sem",
    other: "Egyéb",
    optional: "Opcionális",
    required: "Kötelező",
    default: "Alapértelmezett",
    custom: "Egyéni",
    auto: "Automatikus",
    manual: "Kézi"
  }
}
