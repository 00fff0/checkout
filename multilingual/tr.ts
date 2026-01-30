export default {
  checkout: {
    // 左侧面板
    payment: "Ödeme:",
    convert_into: "Dönüştür",
    security_info: "Ödemeniz SSL şifrelemesi ile korunmaktadır",
    order_no: "Sipariş No",
    powered_by: "Tarafından desteklenmektedir",
    terms: "Şartlar",
    privacy: "Gizlilik",

    // 支付方式
    payment_methods: "Ödeme Yöntemleri",

    // 银行卡信息
    bank_card_info: "Kart Bilgileri",
    card_number: "Kart Numarası",
    cvv: "CVV",
    cvv_tip: "CVV, Visa, MasterCard veya JCB kartınızın arkasındaki son 3 hanedir.",
    what: "Nedir?",

    // 账单地址
    billing_address: "Fatura Adresi",
    first_name: "Ad",
    last_name: "Soyad",
    country_or_region: "Ülke veya Bölge",
    street: "Sokak",
    city_town: "Şehir",
    state_province: "İl",
    zip_code: "Posta Kodu",
    email: "E-posta",
    phone: "Telefon",

    // USDT支付
    network: "Ağ",
    qr_code: "QR Kodu",
    payment_completed: "Ödeme Tamamlandı",
    usdt_notice_1: "Lütfen USDT'yi bu adrese yalnızca TRC20 üzerinden gönderin. Yanlış ağa gönderilen coinler muhtemelen kalıcı olarak kaybolacaktır.",
    usdt_notice_2: "Blockchain üzerinde fon transferinden sonra birkaç dakikalık bir gecikme olabilir.",
    usdt_notice_3: "Lütfen 30 dakika içinde adrese {amount} USDT transfer edin",

    // SEPA/银行转账
    bank_details_title: "Transferi yapmak için aşağıdaki banka bilgilerini kullanın",
    receiving_account: "Alıcı Hesap",
    additional_info: "Ek Bilgiler",
    sepa_notice_1: "Gönderen adının doğrulanmış KYC adınızla eşleştiğinden emin olun.",
    sepa_notice_2: "Transfer ücretleri gönderen tarafından karşılanır. Sipariş, gerçek alınan tutara göre onaylanacaktır.",
    sepa_notice_3: "Transferlerin 0-3 iş günü içinde tamamlanması beklenmektedir.",

    // 银行转账
    payment_account: "Ödeme Hesabı",
    bank_name: "Banka Adı",
    bank_account_number: "Banka Hesap Numarası",
    name: "İsim",
    transferred: "Transfer Edildi",
    bank_transfer_notice: "Parayı alıcı hesaba transfer etmek için ödeme hesabınızı kullanın. Platform parayı otomatik olarak transfer etmez.",

    // PER Transfer
    per_transfer_info: "PER Transfer Bilgileri",
    identification_type: "Kimlik Türü",
    id_number: "Kimlik Numarası",

    // 按钮
    make_payment: "ÖDEME YAP",
    processing: "İşleniyor...",

    // 提示信息
    payment_notice: "Döviz kuru nedeniyle, hesap özetinizdeki tutar gerçek fiyattan biraz farklı olabilir.",
    copy_success: "Kopyalandı",

    // 验证错误
    first_name_empty: "Ad boş olamaz",
    last_name_empty: "Soyad boş olamaz",
    first_name_invalid: "Ad rakam veya @ işareti içeremez",
    last_name_invalid: "Soyad rakam veya @ işareti içeremez",
    email_empty: "E-posta boş olamaz",
    email_invalid: "Lütfen geçerli bir e-posta adresi girin",
    phone_empty: "Telefon boş olamaz",
    id_type_empty: "Lütfen bir kimlik türü seçin",
    id_number_empty: "Kimlik numarası boş olamaz",
    bank_name_required: "Lütfen banka adını girin.",
    bank_account_required: "Lütfen banka hesap numarasını girin.",
    name_required: "Lütfen isim girin.",
    verification_required: "Lütfen önce doğrulamayı tamamlayın.",
    payment_failed: "Ödeme başarısız oldu, lütfen tekrar deneyin",
    payment_processing_failed: "Ödeme işleme başarısız oldu",
    google_pay_loading: "Google Pay hala yükleniyor, lütfen daha sonra tekrar deneyin",

    // 结果页面
    payment_successful: "Ödeme Başarılı",
    payment_failed_result: "Ödeme Başarısız",
    payment_processing: "Ödeme İşleniyor...",
    confirm: "Onayla",
    transaction_completed: "İşlem Tamamlandı",
    transaction_failed: "İşlem Başarısız",
    transaction_processing: "İşlem Devam Ediyor",
    not_paid_in_time: "Belirlenen sürede ödeme yapmadınız",
    transaction_confirm_time: "İşlemin 3 dakika içinde onaylanması beklenmektedir",
    view_on_browser: "Tarayıcıda Görüntüle",
    link_expired: "Üzgünüz, bu bağlantı zaten kullanılmış",

    // 错误页面
    return: "Geri Dön",

    // 银行转账页面
    basic_information: "Temel Bilgiler",
    bank_country: "Banka Ülkesi",
    bank_account_currency: "Hesap Para Birimi",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Ödeme bilgileriniz 128-bit VeriSign SSL ile güvenli bir şekilde şifrelenecektir.",

    // SEPA 银行转账标签
    receiver_name: "Alıcı Adı",
    iban: "IBAN",
    bic: "BIC",
    reference: "Referans",
    reference_tip: "(Transfer için doğru referans kodunu kullandığınızdan emin olun, aksi takdirde transfer başarısız olacaktır.)",

    // 支付方式名称
    pay_bank_card: "Banka Kartı",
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
    pay_per_transfer: "PER Transfer",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Bankaları",

    // 身份证类型
    id_type_cc: "Kimlik Kartı (CC)",
    id_type_ce: "Yabancı Kimlik Kartı (CE)",
    id_type_tin: "Vergi Kimlik Numarası (TIN)",
    id_type_pas: "Pasaport (PAS)",
    id_type_par: "Çıkış Belgesi (PAR)",
    id_type_lmi: "Askeri Kimlik (LMI)",

    // 卡片验证消息
    card_number_empty: "Kart numarası boş olamaz",
    exp_date_empty: "Son kullanma tarihi boş olamaz",
    cvv_empty: "CVV boş olamaz",
    country_empty: "Ülke boş olamaz",
    street_empty: "Sokak boş olamaz",
    city_empty: "Şehir boş olamaz",
    state_empty: "İl boş olamaz",
    zip_empty: "Posta kodu boş olamaz",
    invalid_exp_date: "Geçersiz son kullanma tarihi",
    invalid_cvv_format: "Geçersiz CVV formatı",
    invalid_first_name_format: "Geçersiz ad formatı",
    invalid_last_name_format: "Geçersiz soyad formatı",
    invalid_address_format: "Geçersiz adres formatı",
    invalid_email_format: "Geçersiz e-posta formatı",
    invalid_phone_format: "Telefon numarası 6-15 haneli olmalıdır",
    invalid_zip_format: "Geçersiz posta kodu formatı",
    invalid_city_format: "Geçersiz şehir formatı",
    invalid_state_format: "Geçersiz il formatı",

    // VnBankTransfer 组件
    bank_list: "Banka Listesi",
    more_banks: "Daha Fazla Banka",
    collapse_list: "Listeyi Daralt",
    virtual_account: "Sanal Hesap",

    // 组件适配通用
    loading: "Yükleniyor...",
    please_wait: "Lütfen bekleyin",
    processing_request: "İsteğiniz işleniyor",
    success: "Başarılı",
    failed: "Başarısız",
    error: "Hata",
    warning: "Uyarı",
    info: "Bilgi",
    completed: "Tamamlandı",
    pending: "Bekliyor",
    cancelled: "İptal Edildi",
    expired: "Süresi Doldu",
    timeout: "Zaman Aşımı",

    // 通用操作
    cancel: "İptal",
    close: "Kapat",
    save: "Kaydet",
    submit: "Gönder",
    delete: "Sil",
    edit: "Düzenle",
    add: "Ekle",
    remove: "Kaldır",
    search: "Ara",
    filter: "Filtrele",
    sort: "Sırala",
    refresh: "Yenile",
    retry: "Tekrar Dene",
    back: "Geri",
    next: "İleri",
    previous: "Önceki",
    continue: "Devam Et",
    finish: "Bitir",
    skip: "Atla",

    // 通用提示
    required_field: "Bu alan zorunludur",
    invalid_input: "Geçersiz giriş",
    please_select: "Lütfen seçin",
    please_enter: "Lütfen girin",
    no_data: "Veri yok",
    no_results: "Sonuç bulunamadı",
    operation_success: "İşlem başarılı",
    operation_failed: "İşlem başarısız",
    save_success: "Başarıyla kaydedildi",
    save_failed: "Kaydetme başarısız",
    delete_success: "Başarıyla silindi",
    delete_failed: "Silme başarısız",
    update_success: "Başarıyla güncellendi",
    update_failed: "Güncelleme başarısız",

    // 确认对话框
    confirm_delete: "Silmek istediğinizden emin misiniz?",
    confirm_cancel: "İptal etmek istediğinizden emin misiniz?",
    confirm_submit: "Göndermek istediğinizden emin misiniz?",
    cannot_undo: "Bu işlem geri alınamaz",

    // 时间相关
    today: "Bugün",
    yesterday: "Dün",
    tomorrow: "Yarın",
    this_week: "Bu Hafta",
    this_month: "Bu Ay",
    last_week: "Geçen Hafta",
    last_month: "Geçen Ay",

    // 数量单位
    total: "Toplam",
    subtotal: "Ara Toplam",
    amount: "Tutar",
    quantity: "Miktar",
    price: "Fiyat",
    discount: "İndirim",
    tax: "Vergi",
    fee: "Ücret",

    // 网络相关
    network_error: "Ağ hatası",
    connection_failed: "Bağlantı başarısız",
    request_timeout: "İstek zaman aşımı",
    server_error: "Sunucu hatası",
    please_check_network: "Lütfen ağ bağlantınızı kontrol edin",

    // 表单验证
    too_short: "Çok kısa",
    too_long: "Çok uzun",
    invalid_format: "Geçersiz format",
    must_be_number: "Sayı olmalıdır",
    must_be_positive: "Pozitif olmalıdır",
    out_of_range: "Aralık dışı",

    // 文件操作
    upload: "Yükle",
    download: "İndir",
    file: "Dosya",
    image: "Resim",
    document: "Belge",
    attachment: "Ek",
    select_file: "Dosya seç",
    file_too_large: "Dosya çok büyük",
    invalid_file_type: "Geçersiz dosya türü",
    upload_success: "Yükleme başarılı",
    upload_failed: "Yükleme başarısız",

    // 分页
    page: "Sayfa",
    per_page: "Sayfa başına",
    first_page: "İlk sayfa",
    last_page: "Son sayfa",
    showing: "Gösteriliyor",
    of: "/",
    items: "öğe",

    // 状态标签
    active: "Aktif",
    inactive: "Pasif",
    enabled: "Etkin",
    disabled: "Devre Dışı",
    online: "Çevrimiçi",
    offline: "Çevrimdışı",
    available: "Mevcut",
    unavailable: "Mevcut Değil",
    in_stock: "Stokta",
    out_of_stock: "Stokta Yok",

    // 通知消息
    notification: "Bildirim",
    message: "Mesaj",
    alert: "Uyarı",
    reminder: "Hatırlatıcı",
    new_message: "Yeni mesaj",
    no_notifications: "Bildirim yok",
    mark_as_read: "Okundu olarak işaretle",
    mark_all_read: "Tümünü okundu işaretle",

    // 权限相关
    permission_denied: "İzin reddedildi",
    access_denied: "Erişim reddedildi",
    unauthorized: "Yetkisiz",
    forbidden: "Yasak",
    not_found: "Bulunamadı",
    page_not_found: "Sayfa bulunamadı",

    // 数据操作
    view: "Görüntüle",
    view_details: "Detayları görüntüle",
    show_more: "Daha fazla göster",
    show_less: "Daha az göster",
    expand: "Genişlet",
    collapse: "Daralt",
    select_all: "Tümünü seç",
    deselect_all: "Seçimi kaldır",
    clear: "Temizle",
    reset: "Sıfırla",
    apply: "Uygula",

    // 导出导入
    export: "Dışa Aktar",
    import: "İçe Aktar",
    export_csv: "CSV Olarak Dışa Aktar",
    export_excel: "Excel Olarak Dışa Aktar",
    export_pdf: "PDF Olarak Dışa Aktar",
    print: "Yazdır",

    // 其他常用
    yes: "Evet",
    no: "Hayır",
    ok: "Tamam",
    done: "Bitti",
    all: "Tümü",
    none: "Hiçbiri",
    other: "Diğer",
    optional: "İsteğe bağlı",
    required: "Zorunlu",
    default: "Varsayılan",
    custom: "Özel",
    auto: "Otomatik",
    manual: "Manuel"
  }
}
