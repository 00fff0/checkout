export default {
  checkout: {
    // 左侧面板
    payment: "Maksu:",
    convert_into: "Muunna valuutaksi",
    security_info: "Maksusi on suojattu SSL-salauksella",
    order_no: "Tilausnro",
    powered_by: "Powered by",
    terms: "Ehdot",
    privacy: "Tietosuoja",

    // 支付方式
    payment_methods: "Maksutavat",

    // 银行卡信息
    bank_card_info: "Korttitiedot",
    card_number: "Kortin numero",
    cvv: "CVV",
    cvv_tip: "CVV on korttisi kääntöpuolella olevat 3 viimeistä numeroa (Visa, MasterCard tai JCB).",
    what: "Mikä?",

    // 账单地址
    billing_address: "Laskutusosoite",
    first_name: "Etunimi",
    last_name: "Sukunimi",
    country_or_region: "Maa tai alue",
    street: "Katuosoite",
    city_town: "Kaupunki",
    state_province: "Lääni/Maakunta",
    zip_code: "Postinumero",
    email: "Sähköposti",
    phone: "Puhelin",

    // USDT支付
    network: "Verkko",
    qr_code: "QR-koodi",
    payment_completed: "Maksu suoritettu",
    usdt_notice_1: "Lähetä USDT vain tähän osoitteeseen TRC20-verkon kautta. Väärään verkkoon lähetetyt kolikot menetetään todennäköisesti pysyvästi.",
    usdt_notice_2: "Varojen siirron jälkeen lohkoketjussa voi olla muutaman minuutin viive.",
    usdt_notice_3: "Siirrä {amount} USDT osoitteeseen 30 minuutin kuluessa",

    // SEPA/银行转账
    bank_details_title: "Käytä alla olevia pankkitietoja siirron tekemiseen",
    receiving_account: "Vastaanottava tili",
    additional_info: "Lisätiedot",
    sepa_notice_1: "Varmista, että lähettäjän nimi vastaa varmentamaasi KYC-nimeä.",
    sepa_notice_2: "Siirtokulut maksaa lähettäjä. Tilaus vahvistetaan todellisen vastaanotetun summan perusteella.",
    sepa_notice_3: "Siirrot suoritetaan yleensä 0-3 arkipäivän kuluessa.",

    // 银行转账
    payment_account: "Maksutili",
    bank_name: "Pankin nimi",
    bank_account_number: "Pankkitilinumero",
    name: "Nimi",
    transferred: "Siirretty",
    bank_transfer_notice: "Käytä maksutiliäsi siirtääksesi rahat vastaanottavalle tilille. Alusta ei siirrä rahoja automaattisesti.",

    // PER Transfer
    per_transfer_info: "PER-siirtotiedot",
    identification_type: "Tunnistautumistyyppi",
    id_number: "Henkilötunnus",

    // 按钮
    make_payment: "SUORITA MAKSU",
    processing: "Käsitellään...",

    // 提示信息
    payment_notice: "Valuuttakurssien vuoksi tiliotteellasi näkyvä summa voi poiketa hieman todellisesta hinnasta.",
    copy_success: "Kopiointi onnistui",

    // 验证错误
    first_name_empty: "Etunimi ei voi olla tyhjä",
    last_name_empty: "Sukunimi ei voi olla tyhjä",
    first_name_invalid: "Etunimi ei voi sisältää numeroita tai @-merkkiä",
    last_name_invalid: "Sukunimi ei voi sisältää numeroita tai @-merkkiä",
    email_empty: "Sähköposti ei voi olla tyhjä",
    email_invalid: "Anna kelvollinen sähköpostiosoite",
    phone_empty: "Puhelin ei voi olla tyhjä",
    id_type_empty: "Valitse tunnistautumistyyppi",
    id_number_empty: "Henkilötunnus ei voi olla tyhjä",
    bank_name_required: "Anna pankin nimi.",
    bank_account_required: "Anna pankkitilinumero.",
    name_required: "Anna nimi.",
    verification_required: "Suorita vahvistus ensin.",
    payment_failed: "Maksu epäonnistui, yritä uudelleen",
    payment_processing_failed: "Maksun käsittely epäonnistui",
    google_pay_loading: "Google Pay latautuu vielä, yritä myöhemmin uudelleen",

    // 结果页面
    payment_successful: "Maksu onnistui",
    payment_failed_result: "Maksu epäonnistui",
    payment_processing: "Maksua käsitellään...",
    confirm: "Vahvista",
    transaction_completed: "Tapahtuma valmis",
    transaction_failed: "Tapahtuma epäonnistui",
    transaction_processing: "Tapahtumaa käsitellään",
    not_paid_in_time: "Et maksanut määräajassa",
    transaction_confirm_time: "Tapahtuma vahvistetaan odotettavasti 3 minuutin kuluessa",
    view_on_browser: "Näytä selaimessa",
    link_expired: "Valitettavasti tämä linkki on jo käytetty",

    // 错误页面
    return: "Palaa",

    // 银行转账页面
    basic_information: "Perustiedot",
    bank_country: "Pankin maa",
    bank_account_currency: "Tilin valuutta",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Maksutietosi salataan turvallisesti 128-bittisellä VeriSign SSL:llä.",

    // SEPA 银行转账标签
    receiver_name: "Vastaanottajan nimi",
    iban: "IBAN",
    bic: "BIC",
    reference: "Viite",
    reference_tip: "(Varmista, että käytät oikeaa viitettä siirrossa, muuten siirto epäonnistuu.)",

    // 支付方式名称
    pay_bank_card: "Pankkikortti",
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
    pay_per_transfer: "PER-siirto",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Henkilökortti (CC)",
    id_type_ce: "Ulkomaalaisen henkilökortti (CE)",
    id_type_tin: "Verotunnus (TIN)",
    id_type_pas: "Passi (PAS)",
    id_type_par: "Poistumistodistus (PAR)",
    id_type_lmi: "Sotilashenkilökortti (LMI)",

    // 卡片验证消息
    card_number_empty: "Kortin numero ei voi olla tyhjä",
    exp_date_empty: "Vanhentumispäivä ei voi olla tyhjä",
    cvv_empty: "CVV ei voi olla tyhjä",
    country_empty: "Maa ei voi olla tyhjä",
    street_empty: "Katu ei voi olla tyhjä",
    city_empty: "Kaupunki ei voi olla tyhjä",
    state_empty: "Lääni ei voi olla tyhjä",
    zip_empty: "Postinumero ei voi olla tyhjä",
    invalid_exp_date: "Virheellinen vanhentumispäivä",
    invalid_cvv_format: "Virheellinen CVV-muoto",
    invalid_first_name_format: "Virheellinen etunimen muoto",
    invalid_last_name_format: "Virheellinen sukunimen muoto",
    invalid_address_format: "Virheellinen osoitemuoto",
    invalid_email_format: "Virheellinen sähköpostimuoto",
    invalid_phone_format: "Puhelinnumerossa tulee olla 6-15 numeroa",
    invalid_zip_format: "Virheellinen postinumeromuoto",
    invalid_city_format: "Virheellinen kaupunkimuoto",
    invalid_state_format: "Virheellinen lääni/maakuntamuoto",

    // VnBankTransfer 组件
    bank_list: "Pankkilista",
    more_banks: "Lisää pankkeja",
    collapse_list: "Supista lista",
    virtual_account: "Virtuaalitili",

    // 组件适配通用
    loading: "Ladataan...",
    please_wait: "Odota hetki",
    processing_request: "Käsitellään pyyntöäsi",
    success: "Onnistui",
    failed: "Epäonnistui",
    error: "Virhe",
    warning: "Varoitus",
    info: "Tiedot",
    completed: "Valmis",
    pending: "Odottaa",
    cancelled: "Peruutettu",
    expired: "Vanhentunut",
    timeout: "Aikakatkaisu",

    // 通用操作
    cancel: "Peruuta",
    close: "Sulje",
    save: "Tallenna",
    submit: "Lähetä",
    delete: "Poista",
    edit: "Muokkaa",
    add: "Lisää",
    remove: "Poista",
    search: "Haku",
    filter: "Suodata",
    sort: "Lajittele",
    refresh: "Päivitä",
    retry: "Yritä uudelleen",
    back: "Takaisin",
    next: "Seuraava",
    previous: "Edellinen",
    continue: "Jatka",
    finish: "Viimeistele",
    skip: "Ohita",

    // 通用提示
    required_field: "Tämä kenttä on pakollinen",
    invalid_input: "Virheellinen syöte",
    please_select: "Valitse",
    please_enter: "Syötä",
    no_data: "Ei tietoja saatavilla",
    no_results: "Ei tuloksia",
    operation_success: "Toiminto onnistui",
    operation_failed: "Toiminto epäonnistui",
    save_success: "Tallennettu onnistuneesti",
    save_failed: "Tallennus epäonnistui",
    delete_success: "Poistettu onnistuneesti",
    delete_failed: "Poisto epäonnistui",
    update_success: "Päivitetty onnistuneesti",
    update_failed: "Päivitys epäonnistui",

    // 确认对话框
    confirm_delete: "Haluatko varmasti poistaa?",
    confirm_cancel: "Haluatko varmasti peruuttaa?",
    confirm_submit: "Haluatko varmasti lähettää?",
    cannot_undo: "Tätä toimintoa ei voi peruuttaa",

    // 时间相关
    today: "Tänään",
    yesterday: "Eilen",
    tomorrow: "Huomenna",
    this_week: "Tällä viikolla",
    this_month: "Tässä kuussa",
    last_week: "Viime viikolla",
    last_month: "Viime kuussa",

    // 数量单位
    total: "Yhteensä",
    subtotal: "Välisumma",
    amount: "Summa",
    quantity: "Määrä",
    price: "Hinta",
    discount: "Alennus",
    tax: "Vero",
    fee: "Maksu",

    // 网络相关
    network_error: "Verkkovirhe",
    connection_failed: "Yhteys epäonnistui",
    request_timeout: "Pyyntö aikakatkaistiin",
    server_error: "Palvelinvirhe",
    please_check_network: "Tarkista verkkoyhteytesi",

    // 表单验证
    too_short: "Liian lyhyt",
    too_long: "Liian pitkä",
    invalid_format: "Virheellinen muoto",
    must_be_number: "Täytyy olla numero",
    must_be_positive: "Täytyy olla positiivinen",
    out_of_range: "Alueen ulkopuolella",

    // 文件操作
    upload: "Lataa",
    download: "Lataa",
    file: "Tiedosto",
    image: "Kuva",
    document: "Asiakirja",
    attachment: "Liite",
    select_file: "Valitse tiedosto",
    file_too_large: "Tiedosto on liian suuri",
    invalid_file_type: "Virheellinen tiedostotyyppi",
    upload_success: "Lataus onnistui",
    upload_failed: "Lataus epäonnistui",

    // 分页
    page: "Sivu",
    per_page: "Per sivu",
    first_page: "Ensimmäinen sivu",
    last_page: "Viimeinen sivu",
    showing: "Näytetään",
    of: "/",
    items: "kohdetta",

    // 状态标签
    active: "Aktiivinen",
    inactive: "Ei aktiivinen",
    enabled: "Käytössä",
    disabled: "Pois käytöstä",
    online: "Online",
    offline: "Offline",
    available: "Saatavilla",
    unavailable: "Ei saatavilla",
    in_stock: "Varastossa",
    out_of_stock: "Loppu",

    // 通知消息
    notification: "Ilmoitus",
    message: "Viesti",
    alert: "Hälytys",
    reminder: "Muistutus",
    new_message: "Uusi viesti",
    no_notifications: "Ei ilmoituksia",
    mark_as_read: "Merkitse luetuksi",
    mark_all_read: "Merkitse kaikki luetuiksi",

    // 权限相关
    permission_denied: "Lupa evätty",
    access_denied: "Pääsy evätty",
    unauthorized: "Ei valtuutettu",
    forbidden: "Kielletty",
    not_found: "Ei löytynyt",
    page_not_found: "Sivua ei löytynyt",

    // 数据操作
    view: "Näytä",
    view_details: "Näytä tiedot",
    show_more: "Näytä lisää",
    show_less: "Näytä vähemmän",
    expand: "Laajenna",
    collapse: "Supista",
    select_all: "Valitse kaikki",
    deselect_all: "Poista valinnat",
    clear: "Tyhjennä",
    reset: "Nollaa",
    apply: "Käytä",

    // 导出导入
    export: "Vie",
    import: "Tuo",
    export_csv: "Vie CSV",
    export_excel: "Vie Excel",
    export_pdf: "Vie PDF",
    print: "Tulosta",

    // 其他常用
    yes: "Kyllä",
    no: "Ei",
    ok: "OK",
    done: "Valmis",
    all: "Kaikki",
    none: "Ei mikään",
    other: "Muu",
    optional: "Valinnainen",
    required: "Pakollinen",
    default: "Oletus",
    custom: "Mukautettu",
    auto: "Automaattinen",
    manual: "Manuaalinen"
  }
}
