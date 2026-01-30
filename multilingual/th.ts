export default {
  checkout: {
    // 左侧面板
    payment: "การชำระเงิน:",
    convert_into: "แปลงเป็น",
    security_info: "การชำระเงินของคุณได้รับการปกป้องด้วยการเข้ารหัส SSL",
    order_no: "หมายเลขคำสั่งซื้อ",
    powered_by: "ขับเคลื่อนโดย",
    terms: "ข้อกำหนด",
    privacy: "ความเป็นส่วนตัว",

    // 支付方式
    payment_methods: "วิธีการชำระเงิน",

    // 银行卡信息
    bank_card_info: "ข้อมูลบัตร",
    card_number: "หมายเลขบัตร",
    cvv: "CVV",
    cvv_tip: "CVV คือเลข 3 หลักสุดท้ายที่ด้านหลังบัตร Visa, MasterCard หรือ JCB ของคุณ",
    what: "คืออะไร?",

    // 账单地址
    billing_address: "ที่อยู่สำหรับเรียกเก็บเงิน",
    first_name: "ชื่อ",
    last_name: "นามสกุล",
    country_or_region: "ประเทศหรือภูมิภาค",
    street: "ที่อยู่",
    city_town: "เมือง",
    state_province: "จังหวัด",
    zip_code: "รหัสไปรษณีย์",
    email: "อีเมล",
    phone: "โทรศัพท์",

    // USDT支付
    network: "เครือข่าย",
    qr_code: "QR โค้ด",
    payment_completed: "ชำระเงินเสร็จสิ้น",
    usdt_notice_1: "กรุณาส่ง USDT ไปยังที่อยู่นี้ผ่าน TRC20 เท่านั้น เหรียญที่ส่งไปยังเครือข่ายผิดอาจสูญหายถาวร",
    usdt_notice_2: "อาจมีความล่าช้าไม่กี่นาทีหลังจากโอนเงินบนบล็อกเชน",
    usdt_notice_3: "กรุณาโอน {amount} USDT ไปยังที่อยู่ภายใน 30 นาที",

    // SEPA/银行转账
    bank_details_title: "ใช้รายละเอียดธนาคารด้านล่างเพื่อทำการโอน",
    receiving_account: "บัญชีผู้รับ",
    additional_info: "ข้อมูลเพิ่มเติม",
    sepa_notice_1: "ตรวจสอบให้แน่ใจว่าชื่อผู้ส่งตรงกับชื่อ KYC ที่ยืนยันแล้วของคุณ",
    sepa_notice_2: "ค่าธรรมเนียมการโอนจะถูกเรียกเก็บจากผู้ส่ง คำสั่งซื้อจะได้รับการยืนยันตามจำนวนเงินที่ได้รับจริง",
    sepa_notice_3: "คาดว่าการโอนจะเสร็จสิ้นภายใน 0-3 วันทำการ",

    // 银行转账
    payment_account: "บัญชีชำระเงิน",
    bank_name: "ชื่อธนาคาร",
    bank_account_number: "หมายเลขบัญชีธนาคาร",
    name: "ชื่อ",
    transferred: "โอนแล้ว",
    bank_transfer_notice: "ใช้บัญชีชำระเงินของคุณเพื่อโอนเงินไปยังบัญชีผู้รับ แพลตฟอร์มไม่โอนเงินโดยอัตโนมัติ",

    // PER Transfer
    per_transfer_info: "ข้อมูลการโอน PER",
    identification_type: "ประเภทบัตรประจำตัว",
    id_number: "หมายเลขบัตรประจำตัว",

    // 按钮
    make_payment: "ชำระเงิน",
    processing: "กำลังดำเนินการ...",

    // 提示信息
    payment_notice: "เนื่องจากอัตราแลกเปลี่ยน จำนวนเงินในใบแจ้งยอดของคุณอาจแตกต่างจากราคาจริงเล็กน้อย",
    copy_success: "คัดลอกแล้ว",

    // 验证错误
    first_name_empty: "ชื่อต้องไม่ว่างเปล่า",
    last_name_empty: "นามสกุลต้องไม่ว่างเปล่า",
    first_name_invalid: "ชื่อต้องไม่มีตัวเลขหรือสัญลักษณ์ @",
    last_name_invalid: "นามสกุลต้องไม่มีตัวเลขหรือสัญลักษณ์ @",
    email_empty: "อีเมลต้องไม่ว่างเปล่า",
    email_invalid: "กรุณาใส่ที่อยู่อีเมลที่ถูกต้อง",
    phone_empty: "โทรศัพท์ต้องไม่ว่างเปล่า",
    id_type_empty: "กรุณาเลือกประเภทบัตรประจำตัว",
    id_number_empty: "หมายเลขบัตรประจำตัวต้องไม่ว่างเปล่า",
    bank_name_required: "กรุณาใส่ชื่อธนาคาร",
    bank_account_required: "กรุณาใส่หมายเลขบัญชีธนาคาร",
    name_required: "กรุณาใส่ชื่อ",
    verification_required: "กรุณายืนยันตัวตนก่อน",
    payment_failed: "การชำระเงินล้มเหลว กรุณาลองอีกครั้ง",
    payment_processing_failed: "การประมวลผลการชำระเงินล้มเหลว",
    google_pay_loading: "Google Pay กำลังโหลด กรุณาลองอีกครั้งภายหลัง",

    // 结果页面
    payment_successful: "ชำระเงินสำเร็จ",
    payment_failed_result: "การชำระเงินล้มเหลว",
    payment_processing: "กำลังประมวลผลการชำระเงิน...",
    confirm: "ยืนยัน",
    transaction_completed: "ธุรกรรมเสร็จสิ้น",
    transaction_failed: "ธุรกรรมล้มเหลว",
    transaction_processing: "กำลังประมวลผลธุรกรรม",
    not_paid_in_time: "คุณไม่ได้ชำระเงินภายในเวลาที่กำหนด",
    transaction_confirm_time: "คาดว่าธุรกรรมจะได้รับการยืนยันภายใน 3 นาที",
    view_on_browser: "ดูในเบราว์เซอร์",
    link_expired: "ขออภัย ลิงก์นี้ถูกใช้งานแล้ว",

    // 错误页面
    return: "กลับ",

    // 银行转账页面
    basic_information: "ข้อมูลพื้นฐาน",
    bank_country: "ประเทศของธนาคาร",
    bank_account_currency: "สกุลเงินของบัญชี",
    swift_bic: "SWIFT/BIC",
    ssl_security: "ข้อมูลการชำระเงินของคุณจะถูกเข้ารหัสอย่างปลอดภัยด้วย VeriSign SSL 128 บิต",

    // SEPA 银行转账标签
    receiver_name: "ชื่อผู้รับ",
    iban: "IBAN",
    bic: "BIC",
    reference: "หมายเลขอ้างอิง",
    reference_tip: "(ตรวจสอบให้แน่ใจว่าใช้หมายเลขอ้างอิงที่ถูกต้อง มิฉะนั้นการโอนจะล้มเหลว)",

    // 支付方式名称
    pay_bank_card: "บัตรธนาคาร",
    pay_alipay: "Alipay",
    pay_unionpay: "UnionPay",
    pay_wechat: "WeChat",
    pay_usdt: "USDT",
    pay_pix: "PIX",
    pay_gcash: "GCash",
    pay_sepa: "SEPA",
    pay_bpi: "BPI",
    pay_truemoney: "TrueMoney",
    pay_rabbit_line: "Rabbit LINE Pay",
    pay_touch_n_go: "Touch n Go",
    pay_boost: "Boost",
    pay_dana: "DANA",
    pay_spei: "SPEI",
    pay_pse: "PSE",
    pay_per_transfer: "การโอน PER",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "ธนาคารเวียดนาม",

    // 身份证类型
    id_type_cc: "บัตรประชาชน (CC)",
    id_type_ce: "บัตรประจำตัวคนต่างด้าว (CE)",
    id_type_tin: "หมายเลขประจำตัวผู้เสียภาษี (TIN)",
    id_type_pas: "หนังสือเดินทาง (PAS)",
    id_type_par: "ใบอนุญาตออกนอกประเทศ (PAR)",
    id_type_lmi: "บัตรประจำตัวทหาร (LMI)",

    // 卡片验证消息
    card_number_empty: "หมายเลขบัตรต้องไม่ว่างเปล่า",
    exp_date_empty: "วันหมดอายุต้องไม่ว่างเปล่า",
    cvv_empty: "CVV ต้องไม่ว่างเปล่า",
    country_empty: "ประเทศต้องไม่ว่างเปล่า",
    street_empty: "ที่อยู่ต้องไม่ว่างเปล่า",
    city_empty: "เมืองต้องไม่ว่างเปล่า",
    state_empty: "จังหวัดต้องไม่ว่างเปล่า",
    zip_empty: "รหัสไปรษณีย์ต้องไม่ว่างเปล่า",
    invalid_exp_date: "วันหมดอายุไม่ถูกต้อง",
    invalid_cvv_format: "รูปแบบ CVV ไม่ถูกต้อง",
    invalid_first_name_format: "รูปแบบชื่อไม่ถูกต้อง",
    invalid_last_name_format: "รูปแบบนามสกุลไม่ถูกต้อง",
    invalid_address_format: "รูปแบบที่อยู่ไม่ถูกต้อง",
    invalid_email_format: "รูปแบบอีเมลไม่ถูกต้อง",
    invalid_phone_format: "หมายเลขโทรศัพท์ต้องมี 6-15 หลัก",
    invalid_zip_format: "รูปแบบรหัสไปรษณีย์ไม่ถูกต้อง",
    invalid_city_format: "รูปแบบเมืองไม่ถูกต้อง",
    invalid_state_format: "รูปแบบจังหวัดไม่ถูกต้อง",

    // VnBankTransfer 组件
    bank_list: "รายชื่อธนาคาร",
    more_banks: "ธนาคารอื่นๆ",
    collapse_list: "ย่อรายการ",
    virtual_account: "บัญชีเสมือน",

    // 组件适配通用
    loading: "กำลังโหลด...",
    please_wait: "กรุณารอสักครู่",
    processing_request: "กำลังประมวลผลคำขอของคุณ",
    success: "สำเร็จ",
    failed: "ล้มเหลว",
    error: "ข้อผิดพลาด",
    warning: "คำเตือน",
    info: "ข้อมูล",
    completed: "เสร็จสิ้น",
    pending: "รอดำเนินการ",
    cancelled: "ยกเลิกแล้ว",
    expired: "หมดอายุ",
    timeout: "หมดเวลา",

    // 通用操作
    cancel: "ยกเลิก",
    close: "ปิด",
    save: "บันทึก",
    submit: "ส่ง",
    delete: "ลบ",
    edit: "แก้ไข",
    add: "เพิ่ม",
    remove: "ลบออก",
    search: "ค้นหา",
    filter: "กรอง",
    sort: "เรียงลำดับ",
    refresh: "รีเฟรช",
    retry: "ลองอีกครั้ง",
    back: "กลับ",
    next: "ถัดไป",
    previous: "ก่อนหน้า",
    continue: "ดำเนินการต่อ",
    finish: "เสร็จสิ้น",
    skip: "ข้าม",

    // 通用提示
    required_field: "จำเป็นต้องกรอกช่องนี้",
    invalid_input: "ข้อมูลไม่ถูกต้อง",
    please_select: "กรุณาเลือก",
    please_enter: "กรุณาใส่",
    no_data: "ไม่มีข้อมูล",
    no_results: "ไม่พบผลลัพธ์",
    operation_success: "ดำเนินการสำเร็จ",
    operation_failed: "ดำเนินการล้มเหลว",
    save_success: "บันทึกสำเร็จ",
    save_failed: "บันทึกล้มเหลว",
    delete_success: "ลบสำเร็จ",
    delete_failed: "ลบล้มเหลว",
    update_success: "อัปเดตสำเร็จ",
    update_failed: "อัปเดตล้มเหลว",

    // 确认对话框
    confirm_delete: "คุณแน่ใจหรือไม่ว่าต้องการลบ?",
    confirm_cancel: "คุณแน่ใจหรือไม่ว่าต้องการยกเลิก?",
    confirm_submit: "คุณแน่ใจหรือไม่ว่าต้องการส่ง?",
    cannot_undo: "การกระทำนี้ไม่สามารถย้อนกลับได้",

    // 时间相关
    today: "วันนี้",
    yesterday: "เมื่อวาน",
    tomorrow: "พรุ่งนี้",
    this_week: "สัปดาห์นี้",
    this_month: "เดือนนี้",
    last_week: "สัปดาห์ที่แล้ว",
    last_month: "เดือนที่แล้ว",

    // 数量单位
    total: "รวม",
    subtotal: "รวมย่อย",
    amount: "จำนวนเงิน",
    quantity: "จำนวน",
    price: "ราคา",
    discount: "ส่วนลด",
    tax: "ภาษี",
    fee: "ค่าธรรมเนียม",

    // 网络相关
    network_error: "ข้อผิดพลาดเครือข่าย",
    connection_failed: "การเชื่อมต่อล้มเหลว",
    request_timeout: "คำขอหมดเวลา",
    server_error: "ข้อผิดพลาดเซิร์ฟเวอร์",
    please_check_network: "กรุณาตรวจสอบการเชื่อมต่อเครือข่าย",

    // 表单验证
    too_short: "สั้นเกินไป",
    too_long: "ยาวเกินไป",
    invalid_format: "รูปแบบไม่ถูกต้อง",
    must_be_number: "ต้องเป็นตัวเลข",
    must_be_positive: "ต้องเป็นจำนวนบวก",
    out_of_range: "อยู่นอกช่วง",

    // 文件操作
    upload: "อัปโหลด",
    download: "ดาวน์โหลด",
    file: "ไฟล์",
    image: "รูปภาพ",
    document: "เอกสาร",
    attachment: "ไฟล์แนบ",
    select_file: "เลือกไฟล์",
    file_too_large: "ไฟล์ใหญ่เกินไป",
    invalid_file_type: "ประเภทไฟล์ไม่ถูกต้อง",
    upload_success: "อัปโหลดสำเร็จ",
    upload_failed: "อัปโหลดล้มเหลว",

    // 分页
    page: "หน้า",
    per_page: "ต่อหน้า",
    first_page: "หน้าแรก",
    last_page: "หน้าสุดท้าย",
    showing: "แสดง",
    of: "จาก",
    items: "รายการ",

    // 状态标签
    active: "ใช้งาน",
    inactive: "ไม่ใช้งาน",
    enabled: "เปิดใช้งาน",
    disabled: "ปิดใช้งาน",
    online: "ออนไลน์",
    offline: "ออฟไลน์",
    available: "พร้อมใช้งาน",
    unavailable: "ไม่พร้อมใช้งาน",
    in_stock: "มีในสต็อก",
    out_of_stock: "สินค้าหมด",

    // 通知消息
    notification: "การแจ้งเตือน",
    message: "ข้อความ",
    alert: "แจ้งเตือน",
    reminder: "เตือนความจำ",
    new_message: "ข้อความใหม่",
    no_notifications: "ไม่มีการแจ้งเตือน",
    mark_as_read: "ทำเครื่องหมายว่าอ่านแล้ว",
    mark_all_read: "ทำเครื่องหมายทั้งหมดว่าอ่านแล้ว",

    // 权限相关
    permission_denied: "ไม่ได้รับอนุญาต",
    access_denied: "การเข้าถึงถูกปฏิเสธ",
    unauthorized: "ไม่ได้รับอนุญาต",
    forbidden: "ห้ามเข้าถึง",
    not_found: "ไม่พบ",
    page_not_found: "ไม่พบหน้า",

    // 数据操作
    view: "ดู",
    view_details: "ดูรายละเอียด",
    show_more: "แสดงเพิ่มเติม",
    show_less: "แสดงน้อยลง",
    expand: "ขยาย",
    collapse: "ย่อ",
    select_all: "เลือกทั้งหมด",
    deselect_all: "ยกเลิกการเลือกทั้งหมด",
    clear: "ล้าง",
    reset: "รีเซ็ต",
    apply: "นำไปใช้",

    // 导出导入
    export: "ส่งออก",
    import: "นำเข้า",
    export_csv: "ส่งออก CSV",
    export_excel: "ส่งออก Excel",
    export_pdf: "ส่งออก PDF",
    print: "พิมพ์",

    // 其他常用
    yes: "ใช่",
    no: "ไม่",
    ok: "ตกลง",
    done: "เสร็จแล้ว",
    all: "ทั้งหมด",
    none: "ไม่มี",
    other: "อื่นๆ",
    optional: "ไม่บังคับ",
    required: "จำเป็น",
    default: "ค่าเริ่มต้น",
    custom: "กำหนดเอง",
    auto: "อัตโนมัติ",
    manual: "ด้วยตนเอง"
  }
}
