export default {
  checkout: {
    // 左侧面板
    payment: "Πληρωμή:",
    convert_into: "Μετατροπή σε",
    security_info: "Η πληρωμή σας είναι ασφαλής με κρυπτογράφηση SSL",
    order_no: "Αρ. παραγγελίας",
    powered_by: "Powered by",
    terms: "Όροι",
    privacy: "Απόρρητο",

    // 支付方式
    payment_methods: "Μέθοδοι πληρωμής",

    // 银行卡信息
    bank_card_info: "Στοιχεία κάρτας",
    card_number: "Αριθμός κάρτας",
    cvv: "CVV",
    cvv_tip: "Το CVV είναι τα τελευταία 3 ψηφία στο πίσω μέρος της κάρτας Visa, MasterCard ή JCB.",
    what: "Τι;",

    // 账单地址
    billing_address: "Διεύθυνση χρέωσης",
    first_name: "Όνομα",
    last_name: "Επώνυμο",
    country_or_region: "Χώρα ή περιοχή",
    street: "Οδός",
    city_town: "Πόλη",
    state_province: "Περιφέρεια",
    zip_code: "Ταχυδρομικός κώδικας",
    email: "Email",
    phone: "Τηλέφωνο",

    // USDT支付
    network: "Δίκτυο",
    qr_code: "Κωδικός QR",
    payment_completed: "Η πληρωμή ολοκληρώθηκε",
    usdt_notice_1: "Παρακαλούμε στείλτε USDT σε αυτή τη διεύθυνση μόνο μέσω TRC20. Τα νομίσματα που αποστέλλονται στο λάθος δίκτυο πιθανότατα θα χαθούν για πάντα.",
    usdt_notice_2: "Μπορεί να υπάρξει καθυστέρηση μερικών λεπτών μετά τη μεταφορά κεφαλαίων στο blockchain.",
    usdt_notice_3: "Παρακαλούμε μεταφέρετε {amount} USDT στη διεύθυνση εντός 30 λεπτών",

    // SEPA/银行转账
    bank_details_title: "Χρησιμοποιήστε τα παρακάτω τραπεζικά στοιχεία για τη μεταφορά",
    receiving_account: "Λογαριασμός δικαιούχου",
    additional_info: "Πρόσθετες πληροφορίες",
    sepa_notice_1: "Βεβαιωθείτε ότι το όνομα του αποστολέα ταιριάζει με το επαληθευμένο KYC όνομά σας.",
    sepa_notice_2: "Τα έξοδα μεταφοράς βαρύνουν τον αποστολέα. Η παραγγελία θα επιβεβαιωθεί βάσει του πραγματικά ληφθέντος ποσού.",
    sepa_notice_3: "Οι μεταφορές συνήθως ολοκληρώνονται εντός 0-3 εργάσιμων ημερών.",

    // 银行转账
    payment_account: "Λογαριασμός πληρωμής",
    bank_name: "Όνομα τράπεζας",
    bank_account_number: "Αριθμός τραπεζικού λογαριασμού",
    name: "Όνομα",
    transferred: "Μεταφέρθηκε",
    bank_transfer_notice: "Χρησιμοποιήστε τον λογαριασμό πληρωμής σας για να μεταφέρετε χρήματα στον λογαριασμό δικαιούχου. Η πλατφόρμα δεν μεταφέρει χρήματα αυτόματα.",

    // PER Transfer
    per_transfer_info: "Πληροφορίες μεταφοράς PER",
    identification_type: "Τύπος ταυτότητας",
    id_number: "Αριθμός ταυτότητας",

    // 按钮
    make_payment: "ΠΡΑΓΜΑΤΟΠΟΙΗΣΗ ΠΛΗΡΩΜΗΣ",
    processing: "Επεξεργασία...",

    // 提示信息
    payment_notice: "Λόγω της συναλλαγματικής ισοτιμίας, το ποσό που εμφανίζεται στην κίνηση λογαριασμού σας μπορεί να διαφέρει ελαφρώς από την πραγματική τιμή.",
    copy_success: "Αντιγράφηκε",

    // 验证错误
    first_name_empty: "Το όνομα δεν μπορεί να είναι κενό",
    last_name_empty: "Το επώνυμο δεν μπορεί να είναι κενό",
    first_name_invalid: "Το όνομα δεν μπορεί να περιέχει αριθμούς ή το σύμβολο @",
    last_name_invalid: "Το επώνυμο δεν μπορεί να περιέχει αριθμούς ή το σύμβολο @",
    email_empty: "Το email δεν μπορεί να είναι κενό",
    email_invalid: "Εισαγάγετε έγκυρη διεύθυνση email",
    phone_empty: "Το τηλέφωνο δεν μπορεί να είναι κενό",
    id_type_empty: "Επιλέξτε τύπο ταυτότητας",
    id_number_empty: "Ο αριθμός ταυτότητας δεν μπορεί να είναι κενός",
    bank_name_required: "Εισαγάγετε όνομα τράπεζας.",
    bank_account_required: "Εισαγάγετε αριθμό τραπεζικού λογαριασμού.",
    name_required: "Εισαγάγετε ένα όνομα.",
    verification_required: "Παρακαλούμε ολοκληρώστε πρώτα την επαλήθευση.",
    payment_failed: "Η πληρωμή απέτυχε, δοκιμάστε ξανά",
    payment_processing_failed: "Η επεξεργασία πληρωμής απέτυχε",
    google_pay_loading: "Το Google Pay φορτώνει ακόμα, δοκιμάστε αργότερα",

    // 结果页面
    payment_successful: "Επιτυχής πληρωμή",
    payment_failed_result: "Αποτυχία πληρωμής",
    payment_processing: "Επεξεργασία πληρωμής...",
    confirm: "Επιβεβαίωση",
    transaction_completed: "Η συναλλαγή ολοκληρώθηκε",
    transaction_failed: "Η συναλλαγή απέτυχε",
    transaction_processing: "Επεξεργασία συναλλαγής",
    not_paid_in_time: "Δεν πληρώσατε εντός του καθορισμένου χρόνου",
    transaction_confirm_time: "Η συναλλαγή αναμένεται να επιβεβαιωθεί εντός 3 λεπτών",
    view_on_browser: "Προβολή στον browser",
    link_expired: "Λυπούμαστε, αυτός ο σύνδεσμος έχει ήδη χρησιμοποιηθεί",

    // 错误页面
    return: "Επιστροφή",

    // 银行转账页面
    basic_information: "Βασικές πληροφορίες",
    bank_country: "Χώρα τράπεζας",
    bank_account_currency: "Νόμισμα λογαριασμού",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Τα στοιχεία πληρωμής σας θα κρυπτογραφηθούν με ασφάλεια με 128-bit VeriSign SSL.",

    // SEPA 银行转账标签
    receiver_name: "Όνομα δικαιούχου",
    iban: "IBAN",
    bic: "BIC",
    reference: "Αναφορά",
    reference_tip: "(Βεβαιωθείτε ότι χρησιμοποιείτε τον σωστό κωδικό αναφοράς για τη μεταφορά, διαφορετικά η μεταφορά θα αποτύχει.)",

    // 支付方式名称
    pay_bank_card: "Τραπεζική κάρτα",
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
    pay_per_transfer: "Μεταφορά PER",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Ταυτότητα (CC)",
    id_type_ce: "Ταυτότητα αλλοδαπού (CE)",
    id_type_tin: "ΑΦΜ (TIN)",
    id_type_pas: "Διαβατήριο (PAS)",
    id_type_par: "Πιστοποιητικό αναχώρησης (PAR)",
    id_type_lmi: "Στρατιωτική ταυτότητα (LMI)",

    // 卡片验证消息
    card_number_empty: "Ο αριθμός κάρτας δεν μπορεί να είναι κενός",
    exp_date_empty: "Η ημερομηνία λήξης δεν μπορεί να είναι κενή",
    cvv_empty: "Το CVV δεν μπορεί να είναι κενό",
    country_empty: "Η χώρα δεν μπορεί να είναι κενή",
    street_empty: "Η οδός δεν μπορεί να είναι κενή",
    city_empty: "Η πόλη δεν μπορεί να είναι κενή",
    state_empty: "Η περιφέρεια δεν μπορεί να είναι κενή",
    zip_empty: "Ο ταχυδρομικός κώδικας δεν μπορεί να είναι κενός",
    invalid_exp_date: "Μη έγκυρη ημερομηνία λήξης",
    invalid_cvv_format: "Μη έγκυρη μορφή CVV",
    invalid_first_name_format: "Μη έγκυρη μορφή ονόματος",
    invalid_last_name_format: "Μη έγκυρη μορφή επωνύμου",
    invalid_address_format: "Μη έγκυρη μορφή διεύθυνσης",
    invalid_email_format: "Μη έγκυρη μορφή email",
    invalid_phone_format: "Ο αριθμός τηλεφώνου πρέπει να έχει 6-15 ψηφία",
    invalid_zip_format: "Μη έγκυρη μορφή ταχυδρομικού κώδικα",
    invalid_city_format: "Μη έγκυρη μορφή πόλης",
    invalid_state_format: "Μη έγκυρη μορφή περιφέρειας",

    // VnBankTransfer 组件
    bank_list: "Λίστα τραπεζών",
    more_banks: "Περισσότερες τράπεζες",
    collapse_list: "Σύμπτυξη λίστας",
    virtual_account: "Εικονικός λογαριασμός",

    // 组件适配通用
    loading: "Φόρτωση...",
    please_wait: "Παρακαλούμε περιμένετε",
    processing_request: "Επεξεργασία του αιτήματός σας",
    success: "Επιτυχία",
    failed: "Αποτυχία",
    error: "Σφάλμα",
    warning: "Προειδοποίηση",
    info: "Πληροφορία",
    completed: "Ολοκληρώθηκε",
    pending: "Εκκρεμεί",
    cancelled: "Ακυρώθηκε",
    expired: "Έληξε",
    timeout: "Λήξη χρόνου",

    // 通用操作
    cancel: "Ακύρωση",
    close: "Κλείσιμο",
    save: "Αποθήκευση",
    submit: "Υποβολή",
    delete: "Διαγραφή",
    edit: "Επεξεργασία",
    add: "Προσθήκη",
    remove: "Αφαίρεση",
    search: "Αναζήτηση",
    filter: "Φίλτρο",
    sort: "Ταξινόμηση",
    refresh: "Ανανέωση",
    retry: "Επανάληψη",
    back: "Πίσω",
    next: "Επόμενο",
    previous: "Προηγούμενο",
    continue: "Συνέχεια",
    finish: "Ολοκλήρωση",
    skip: "Παράλειψη",

    // 通用提示
    required_field: "Αυτό το πεδίο είναι υποχρεωτικό",
    invalid_input: "Μη έγκυρη εισαγωγή",
    please_select: "Επιλέξτε",
    please_enter: "Εισαγάγετε",
    no_data: "Δεν υπάρχουν διαθέσιμα δεδομένα",
    no_results: "Δεν βρέθηκαν αποτελέσματα",
    operation_success: "Επιτυχής ενέργεια",
    operation_failed: "Αποτυχία ενέργειας",
    save_success: "Αποθηκεύτηκε επιτυχώς",
    save_failed: "Αποτυχία αποθήκευσης",
    delete_success: "Διαγράφηκε επιτυχώς",
    delete_failed: "Αποτυχία διαγραφής",
    update_success: "Ενημερώθηκε επιτυχώς",
    update_failed: "Αποτυχία ενημέρωσης",

    // 确认对话框
    confirm_delete: "Είστε βέβαιοι ότι θέλετε να διαγράψετε;",
    confirm_cancel: "Είστε βέβαιοι ότι θέλετε να ακυρώσετε;",
    confirm_submit: "Είστε βέβαιοι ότι θέλετε να υποβάλετε;",
    cannot_undo: "Αυτή η ενέργεια δεν μπορεί να αναιρεθεί",

    // 时间相关
    today: "Σήμερα",
    yesterday: "Χθες",
    tomorrow: "Αύριο",
    this_week: "Αυτή την εβδομάδα",
    this_month: "Αυτόν τον μήνα",
    last_week: "Την προηγούμενη εβδομάδα",
    last_month: "Τον προηγούμενο μήνα",

    // 数量单位
    total: "Σύνολο",
    subtotal: "Υποσύνολο",
    amount: "Ποσό",
    quantity: "Ποσότητα",
    price: "Τιμή",
    discount: "Έκπτωση",
    tax: "Φόρος",
    fee: "Χρέωση",

    // 网络相关
    network_error: "Σφάλμα δικτύου",
    connection_failed: "Αποτυχία σύνδεσης",
    request_timeout: "Λήξη χρόνου αιτήματος",
    server_error: "Σφάλμα διακομιστή",
    please_check_network: "Ελέγξτε τη σύνδεση δικτύου",

    // 表单验证
    too_short: "Πολύ σύντομο",
    too_long: "Πολύ μεγάλο",
    invalid_format: "Μη έγκυρη μορφή",
    must_be_number: "Πρέπει να είναι αριθμός",
    must_be_positive: "Πρέπει να είναι θετικό",
    out_of_range: "Εκτός εύρους",

    // 文件操作
    upload: "Μεταφόρτωση",
    download: "Λήψη",
    file: "Αρχείο",
    image: "Εικόνα",
    document: "Έγγραφο",
    attachment: "Συνημμένο",
    select_file: "Επιλέξτε αρχείο",
    file_too_large: "Το αρχείο είναι πολύ μεγάλο",
    invalid_file_type: "Μη έγκυρος τύπος αρχείου",
    upload_success: "Επιτυχής μεταφόρτωση",
    upload_failed: "Αποτυχία μεταφόρτωσης",

    // 分页
    page: "Σελίδα",
    per_page: "Ανά σελίδα",
    first_page: "Πρώτη σελίδα",
    last_page: "Τελευταία σελίδα",
    showing: "Εμφάνιση",
    of: "από",
    items: "στοιχεία",

    // 状态标签
    active: "Ενεργό",
    inactive: "Ανενεργό",
    enabled: "Ενεργοποιημένο",
    disabled: "Απενεργοποιημένο",
    online: "Συνδεδεμένος",
    offline: "Αποσυνδεδεμένος",
    available: "Διαθέσιμο",
    unavailable: "Μη διαθέσιμο",
    in_stock: "Σε απόθεμα",
    out_of_stock: "Εξαντλήθηκε",

    // 通知消息
    notification: "Ειδοποίηση",
    message: "Μήνυμα",
    alert: "Ειδοποίηση",
    reminder: "Υπενθύμιση",
    new_message: "Νέο μήνυμα",
    no_notifications: "Δεν υπάρχουν ειδοποιήσεις",
    mark_as_read: "Σήμανση ως αναγνωσμένο",
    mark_all_read: "Σήμανση όλων ως αναγνωσμένα",

    // 权限相关
    permission_denied: "Δεν επιτρέπεται η πρόσβαση",
    access_denied: "Απαγορεύεται η πρόσβαση",
    unauthorized: "Μη εξουσιοδοτημένο",
    forbidden: "Απαγορευμένο",
    not_found: "Δεν βρέθηκε",
    page_not_found: "Η σελίδα δεν βρέθηκε",

    // 数据操作
    view: "Προβολή",
    view_details: "Προβολή λεπτομερειών",
    show_more: "Εμφάνιση περισσότερων",
    show_less: "Εμφάνιση λιγότερων",
    expand: "Ανάπτυξη",
    collapse: "Σύμπτυξη",
    select_all: "Επιλογή όλων",
    deselect_all: "Αποεπιλογή όλων",
    clear: "Εκκαθάριση",
    reset: "Επαναφορά",
    apply: "Εφαρμογή",

    // 导出导入
    export: "Εξαγωγή",
    import: "Εισαγωγή",
    export_csv: "Εξαγωγή CSV",
    export_excel: "Εξαγωγή Excel",
    export_pdf: "Εξαγωγή PDF",
    print: "Εκτύπωση",

    // 其他常用
    yes: "Ναι",
    no: "Όχι",
    ok: "OK",
    done: "Ολοκληρώθηκε",
    all: "Όλα",
    none: "Κανένα",
    other: "Άλλο",
    optional: "Προαιρετικό",
    required: "Υποχρεωτικό",
    default: "Προεπιλογή",
    custom: "Προσαρμοσμένο",
    auto: "Αυτόματο",
    manual: "Χειροκίνητο"
  }
}
