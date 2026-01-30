export default {
  checkout: {
    // 左侧面板
    payment: "Płatność:",
    convert_into: "Przelicz na",
    security_info: "Twoja płatność jest zabezpieczona szyfrowaniem SSL",
    order_no: "Nr zamówienia",
    powered_by: "Powered by",
    terms: "Regulamin",
    privacy: "Prywatność",

    // 支付方式
    payment_methods: "Metody płatności",

    // 银行卡信息
    bank_card_info: "Dane karty",
    card_number: "Numer karty",
    cvv: "CVV",
    cvv_tip: "CVV to ostatnie 3 cyfry na odwrocie Twojej karty Visa, MasterCard lub JCB.",
    what: "Co to?",

    // 账单地址
    billing_address: "Adres rozliczeniowy",
    first_name: "Imię",
    last_name: "Nazwisko",
    country_or_region: "Kraj lub region",
    street: "Ulica",
    city_town: "Miasto",
    state_province: "Województwo",
    zip_code: "Kod pocztowy",
    email: "E-mail",
    phone: "Telefon",

    // USDT支付
    network: "Sieć",
    qr_code: "Kod QR",
    payment_completed: "Płatność zakończona",
    usdt_notice_1: "Wysyłaj USDT na ten adres tylko przez sieć TRC20. Monety wysłane do niewłaściwej sieci prawdopodobnie zostaną utracone na zawsze.",
    usdt_notice_2: "Po przelewie środków na blockchain może wystąpić opóźnienie kilku minut.",
    usdt_notice_3: "Przelej {amount} USDT na podany adres w ciągu 30 minut",

    // SEPA/银行转账
    bank_details_title: "Użyj poniższych danych bankowych do wykonania przelewu",
    receiving_account: "Konto odbiorcy",
    additional_info: "Dodatkowe informacje",
    sepa_notice_1: "Upewnij się, że nazwa nadawcy odpowiada Twojemu zweryfikowanemu imieniu KYC.",
    sepa_notice_2: "Opłaty za przelew ponosi nadawca. Zamówienie zostanie potwierdzone na podstawie faktycznie otrzymanej kwoty.",
    sepa_notice_3: "Przelewy są zwykle realizowane w ciągu 0-3 dni roboczych.",

    // 银行转账
    payment_account: "Konto płatnicze",
    bank_name: "Nazwa banku",
    bank_account_number: "Numer rachunku bankowego",
    name: "Nazwa",
    transferred: "Przelano",
    bank_transfer_notice: "Użyj swojego konta płatniczego, aby przelać pieniądze na konto odbiorcy. Środki nie są przelewane automatycznie przez platformę.",

    // PER Transfer
    per_transfer_info: "Informacje o przelewie PER",
    identification_type: "Typ dokumentu tożsamości",
    id_number: "Numer dokumentu",

    // 按钮
    make_payment: "ZAPŁAĆ",
    processing: "Przetwarzanie...",

    // 提示信息
    payment_notice: "Ze względu na kurs wymiany walut kwota na wyciągu może nieznacznie różnić się od rzeczywistej ceny.",
    copy_success: "Skopiowano",

    // 验证错误
    first_name_empty: "Imię nie może być puste",
    last_name_empty: "Nazwisko nie może być puste",
    first_name_invalid: "Imię nie może zawierać cyfr ani znaku @",
    last_name_invalid: "Nazwisko nie może zawierać cyfr ani znaku @",
    email_empty: "E-mail nie może być pusty",
    email_invalid: "Wprowadź prawidłowy adres e-mail",
    phone_empty: "Telefon nie może być pusty",
    id_type_empty: "Wybierz typ dokumentu tożsamości",
    id_number_empty: "Numer dokumentu nie może być pusty",
    bank_name_required: "Wprowadź nazwę banku.",
    bank_account_required: "Wprowadź numer rachunku bankowego.",
    name_required: "Wprowadź nazwę.",
    verification_required: "Najpierw zakończ weryfikację.",
    payment_failed: "Płatność nie powiodła się, spróbuj ponownie",
    payment_processing_failed: "Przetwarzanie płatności nie powiodło się",
    google_pay_loading: "Google Pay wciąż się ładuje, spróbuj ponownie później",

    // 结果页面
    payment_successful: "Płatność zakończona pomyślnie",
    payment_failed_result: "Płatność nie powiodła się",
    payment_processing: "Przetwarzanie płatności...",
    confirm: "Potwierdź",
    transaction_completed: "Transakcja zakończona",
    transaction_failed: "Transakcja nie powiodła się",
    transaction_processing: "Przetwarzanie transakcji",
    not_paid_in_time: "Nie zapłaciłeś w wyznaczonym czasie",
    transaction_confirm_time: "Transakcja powinna zostać potwierdzona w ciągu 3 minut",
    view_on_browser: "Wyświetl w przeglądarce",
    link_expired: "Przepraszamy, ten link został już użyty",

    // 错误页面
    return: "Wróć",

    // 银行转账页面
    basic_information: "Podstawowe informacje",
    bank_country: "Kraj banku",
    bank_account_currency: "Waluta konta",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Twoje dane płatnicze będą bezpiecznie zaszyfrowane przez 128-bitowy certyfikat VeriSign SSL.",

    // SEPA 银行转账标签
    receiver_name: "Nazwa odbiorcy",
    iban: "IBAN",
    bic: "BIC",
    reference: "Tytuł przelewu",
    reference_tip: "(Upewnij się, że używasz prawidłowego tytułu przelewu, w przeciwnym razie przelew nie powiedzie się.)",

    // 支付方式名称
    pay_bank_card: "Karta bankowa",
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
    pay_per_transfer: "Przelew PER",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Dowód osobisty (CC)",
    id_type_ce: "Karta pobytu cudzoziemca (CE)",
    id_type_tin: "Numer identyfikacji podatkowej (TIN)",
    id_type_pas: "Paszport (PAS)",
    id_type_par: "Zaświadczenie o wyjeździe (PAR)",
    id_type_lmi: "Legitymacja wojskowa (LMI)",

    // 卡片验证消息
    card_number_empty: "Numer karty nie może być pusty",
    exp_date_empty: "Data ważności nie może być pusta",
    cvv_empty: "CVV nie może być pusty",
    country_empty: "Kraj nie może być pusty",
    street_empty: "Ulica nie może być pusta",
    city_empty: "Miasto nie może być puste",
    state_empty: "Województwo nie może być puste",
    zip_empty: "Kod pocztowy nie może być pusty",
    invalid_exp_date: "Nieprawidłowa data ważności",
    invalid_cvv_format: "Nieprawidłowy format CVV",
    invalid_first_name_format: "Nieprawidłowy format imienia",
    invalid_last_name_format: "Nieprawidłowy format nazwiska",
    invalid_address_format: "Nieprawidłowy format adresu",
    invalid_email_format: "Nieprawidłowy format e-mail",
    invalid_phone_format: "Numer telefonu musi mieć od 6 do 15 cyfr",
    invalid_zip_format: "Nieprawidłowy format kodu pocztowego",
    invalid_city_format: "Nieprawidłowy format miasta",
    invalid_state_format: "Nieprawidłowy format województwa",

    // VnBankTransfer 组件
    bank_list: "Lista banków",
    more_banks: "Więcej banków",
    collapse_list: "Zwiń listę",
    virtual_account: "Konto wirtualne",

    // 组件适配通用
    loading: "Ładowanie...",
    please_wait: "Proszę czekać",
    processing_request: "Przetwarzanie żądania",
    success: "Sukces",
    failed: "Niepowodzenie",
    error: "Błąd",
    warning: "Ostrzeżenie",
    info: "Informacja",
    completed: "Zakończone",
    pending: "Oczekujące",
    cancelled: "Anulowane",
    expired: "Wygasłe",
    timeout: "Przekroczono limit czasu",

    // 通用操作
    cancel: "Anuluj",
    close: "Zamknij",
    save: "Zapisz",
    submit: "Wyślij",
    delete: "Usuń",
    edit: "Edytuj",
    add: "Dodaj",
    remove: "Usuń",
    search: "Szukaj",
    filter: "Filtruj",
    sort: "Sortuj",
    refresh: "Odśwież",
    retry: "Ponów",
    back: "Wstecz",
    next: "Dalej",
    previous: "Poprzedni",
    continue: "Kontynuuj",
    finish: "Zakończ",
    skip: "Pomiń",

    // 通用提示
    required_field: "To pole jest wymagane",
    invalid_input: "Nieprawidłowe dane",
    please_select: "Wybierz",
    please_enter: "Wprowadź",
    no_data: "Brak dostępnych danych",
    no_results: "Nie znaleziono wyników",
    operation_success: "Operacja zakończona pomyślnie",
    operation_failed: "Operacja nie powiodła się",
    save_success: "Zapisano pomyślnie",
    save_failed: "Zapisywanie nie powiodło się",
    delete_success: "Usunięto pomyślnie",
    delete_failed: "Usuwanie nie powiodło się",
    update_success: "Zaktualizowano pomyślnie",
    update_failed: "Aktualizacja nie powiodła się",

    // 确认对话框
    confirm_delete: "Czy na pewno chcesz usunąć?",
    confirm_cancel: "Czy na pewno chcesz anulować?",
    confirm_submit: "Czy na pewno chcesz wysłać?",
    cannot_undo: "Tej operacji nie można cofnąć",

    // 时间相关
    today: "Dzisiaj",
    yesterday: "Wczoraj",
    tomorrow: "Jutro",
    this_week: "Ten tydzień",
    this_month: "Ten miesiąc",
    last_week: "Ostatni tydzień",
    last_month: "Ostatni miesiąc",

    // 数量单位
    total: "Razem",
    subtotal: "Suma częściowa",
    amount: "Kwota",
    quantity: "Ilość",
    price: "Cena",
    discount: "Rabat",
    tax: "Podatek",
    fee: "Opłata",

    // 网络相关
    network_error: "Błąd sieci",
    connection_failed: "Połączenie nie powiodło się",
    request_timeout: "Przekroczono limit czasu żądania",
    server_error: "Błąd serwera",
    please_check_network: "Sprawdź połączenie sieciowe",

    // 表单验证
    too_short: "Za krótkie",
    too_long: "Za długie",
    invalid_format: "Nieprawidłowy format",
    must_be_number: "Musi być liczbą",
    must_be_positive: "Musi być dodatnie",
    out_of_range: "Poza zakresem",

    // 文件操作
    upload: "Prześlij",
    download: "Pobierz",
    file: "Plik",
    image: "Obraz",
    document: "Dokument",
    attachment: "Załącznik",
    select_file: "Wybierz plik",
    file_too_large: "Plik jest za duży",
    invalid_file_type: "Nieprawidłowy typ pliku",
    upload_success: "Przesłano pomyślnie",
    upload_failed: "Przesyłanie nie powiodło się",

    // 分页
    page: "Strona",
    per_page: "Na stronę",
    first_page: "Pierwsza strona",
    last_page: "Ostatnia strona",
    showing: "Wyświetlanie",
    of: "z",
    items: "elementów",

    // 状态标签
    active: "Aktywny",
    inactive: "Nieaktywny",
    enabled: "Włączony",
    disabled: "Wyłączony",
    online: "Online",
    offline: "Offline",
    available: "Dostępny",
    unavailable: "Niedostępny",
    in_stock: "Dostępny",
    out_of_stock: "Niedostępny",

    // 通知消息
    notification: "Powiadomienie",
    message: "Wiadomość",
    alert: "Alert",
    reminder: "Przypomnienie",
    new_message: "Nowa wiadomość",
    no_notifications: "Brak powiadomień",
    mark_as_read: "Oznacz jako przeczytane",
    mark_all_read: "Oznacz wszystkie jako przeczytane",

    // 权限相关
    permission_denied: "Brak uprawnień",
    access_denied: "Odmowa dostępu",
    unauthorized: "Nieautoryzowany",
    forbidden: "Zabronione",
    not_found: "Nie znaleziono",
    page_not_found: "Nie znaleziono strony",

    // 数据操作
    view: "Wyświetl",
    view_details: "Wyświetl szczegóły",
    show_more: "Pokaż więcej",
    show_less: "Pokaż mniej",
    expand: "Rozwiń",
    collapse: "Zwiń",
    select_all: "Zaznacz wszystko",
    deselect_all: "Odznacz wszystko",
    clear: "Wyczyść",
    reset: "Resetuj",
    apply: "Zastosuj",

    // 导出导入
    export: "Eksportuj",
    import: "Importuj",
    export_csv: "Eksportuj CSV",
    export_excel: "Eksportuj Excel",
    export_pdf: "Eksportuj PDF",
    print: "Drukuj",

    // 其他常用
    yes: "Tak",
    no: "Nie",
    ok: "OK",
    done: "Gotowe",
    all: "Wszystkie",
    none: "Brak",
    other: "Inne",
    optional: "Opcjonalny",
    required: "Wymagane",
    default: "Domyślny",
    custom: "Niestandardowy",
    auto: "Automatyczny",
    manual: "Ręczny"
  }
}
