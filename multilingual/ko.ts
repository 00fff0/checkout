export default {
  checkout: {
    // 左侧面板
    payment: "결제:",
    convert_into: "통화 변환",
    security_info: "결제는 SSL 암호화로 보호됩니다",
    order_no: "주문 번호",
    powered_by: "Powered by",
    terms: "이용약관",
    privacy: "개인정보처리방침",

    // 支付方式
    payment_methods: "결제 수단",

    // 银行卡信息
    bank_card_info: "카드 정보",
    card_number: "카드 번호",
    cvv: "CVV",
    cvv_tip: "CVV는 Visa, MasterCard 또는 JCB 카드 뒷면에 있는 마지막 3자리 숫자입니다.",
    what: "CVV란?",

    // 账单地址
    billing_address: "청구지 주소",
    first_name: "이름",
    last_name: "성",
    country_or_region: "국가 또는 지역",
    street: "도로명 주소",
    city_town: "시/군/구",
    state_province: "시/도",
    zip_code: "우편번호",
    email: "이메일",
    phone: "전화번호",

    // USDT支付
    network: "네트워크",
    qr_code: "QR 코드",
    payment_completed: "결제 완료",
    usdt_notice_1: "TRC20을 통해서만 이 주소로 USDT를 보내주세요. 잘못된 네트워크로 전송된 코인은 영구적으로 손실될 수 있습니다.",
    usdt_notice_2: "블록체인에서 자금 전송 후 몇 분간 지연이 있을 수 있습니다.",
    usdt_notice_3: "30분 이내에 {amount} USDT를 해당 주소로 전송해 주세요",

    // SEPA/银行转账
    bank_details_title: "아래 은행 정보를 사용하여 이체해 주세요",
    receiving_account: "수취 계좌",
    additional_info: "추가 정보",
    sepa_notice_1: "송금인 이름이 KYC 인증된 이름과 일치하는지 확인해 주세요.",
    sepa_notice_2: "이체 수수료는 송금인이 부담합니다. 주문은 실제 수령 금액을 기준으로 확인됩니다.",
    sepa_notice_3: "이체는 보통 0-3 영업일 이내에 완료됩니다.",

    // 银行转账
    payment_account: "결제 계좌",
    bank_name: "은행명",
    bank_account_number: "은행 계좌번호",
    name: "이름",
    transferred: "이체 완료",
    bank_transfer_notice: "결제 계좌를 사용하여 수취 계좌로 송금해 주세요. 플랫폼은 자동으로 송금하지 않습니다.",

    // PER Transfer
    per_transfer_info: "PER 이체 정보",
    identification_type: "신분증 유형",
    id_number: "신분증 번호",

    // 按钮
    make_payment: "결제하기",
    processing: "처리 중...",

    // 提示信息
    payment_notice: "환율로 인해 명세서에 표시되는 금액이 실제 가격과 약간 다를 수 있습니다.",
    copy_success: "복사됨",

    // 验证错误
    first_name_empty: "이름을 입력해 주세요",
    last_name_empty: "성을 입력해 주세요",
    first_name_invalid: "이름에 숫자나 @ 기호를 포함할 수 없습니다",
    last_name_invalid: "성에 숫자나 @ 기호를 포함할 수 없습니다",
    email_empty: "이메일을 입력해 주세요",
    email_invalid: "유효한 이메일 주소를 입력해 주세요",
    phone_empty: "전화번호를 입력해 주세요",
    id_type_empty: "신분증 유형을 선택해 주세요",
    id_number_empty: "신분증 번호를 입력해 주세요",
    bank_name_required: "은행명을 입력해 주세요.",
    bank_account_required: "은행 계좌번호를 입력해 주세요.",
    name_required: "이름을 입력해 주세요.",
    verification_required: "먼저 인증을 완료해 주세요.",
    payment_failed: "결제에 실패했습니다. 다시 시도해 주세요",
    payment_processing_failed: "결제 처리에 실패했습니다",
    google_pay_loading: "Google Pay를 로딩 중입니다. 잠시 후 다시 시도해 주세요",

    // 结果页面
    payment_successful: "결제 성공",
    payment_failed_result: "결제 실패",
    payment_processing: "결제 처리 중...",
    confirm: "확인",
    transaction_completed: "거래 완료",
    transaction_failed: "거래 실패",
    transaction_processing: "거래 처리 중",
    not_paid_in_time: "지정된 시간 내에 결제가 완료되지 않았습니다",
    transaction_confirm_time: "거래는 3분 이내에 확인될 예정입니다",
    view_on_browser: "브라우저에서 보기",
    link_expired: "죄송합니다. 이 링크는 이미 사용되었습니다",

    // 错误页面
    return: "돌아가기",

    // 银行转账页面
    basic_information: "기본 정보",
    bank_country: "은행 소재 국가",
    bank_account_currency: "계좌 통화",
    swift_bic: "SWIFT/BIC",
    ssl_security: "결제 정보는 128비트 VeriSign SSL로 안전하게 암호화됩니다.",

    // SEPA 银行转账标签
    receiver_name: "수취인명",
    iban: "IBAN",
    bic: "BIC",
    reference: "입금자명",
    reference_tip: "(정확한 입금자명을 사용해야 합니다. 그렇지 않으면 이체가 실패합니다.)",

    // 支付方式名称
    pay_bank_card: "신용/체크카드",
    pay_alipay: "Alipay",
    pay_unionpay: "유니온페이",
    pay_wechat: "WeChat Pay",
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
    pay_per_transfer: "PER 이체",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "베트남 은행",

    // 身份证类型
    id_type_cc: "주민등록증 (CC)",
    id_type_ce: "외국인등록증 (CE)",
    id_type_tin: "납세자번호 (TIN)",
    id_type_pas: "여권 (PAS)",
    id_type_par: "출국증명서 (PAR)",
    id_type_lmi: "군인신분증 (LMI)",

    // 卡片验证消息
    card_number_empty: "카드 번호를 입력해 주세요",
    exp_date_empty: "유효기간을 입력해 주세요",
    cvv_empty: "CVV를 입력해 주세요",
    country_empty: "국가를 입력해 주세요",
    street_empty: "도로명 주소를 입력해 주세요",
    city_empty: "시/군/구를 입력해 주세요",
    state_empty: "시/도를 입력해 주세요",
    zip_empty: "우편번호를 입력해 주세요",
    invalid_exp_date: "유효기간이 올바르지 않습니다",
    invalid_cvv_format: "CVV 형식이 올바르지 않습니다",
    invalid_first_name_format: "이름 형식이 올바르지 않습니다",
    invalid_last_name_format: "성 형식이 올바르지 않습니다",
    invalid_address_format: "주소 형식이 올바르지 않습니다",
    invalid_email_format: "이메일 형식이 올바르지 않습니다",
    invalid_phone_format: "전화번호는 6-15자리여야 합니다",
    invalid_zip_format: "우편번호 형식이 올바르지 않습니다",
    invalid_city_format: "시/군/구 형식이 올바르지 않습니다",
    invalid_state_format: "시/도 형식이 올바르지 않습니다",

    // VnBankTransfer 组件
    bank_list: "은행 목록",
    more_banks: "더 많은 은행",
    collapse_list: "목록 접기",
    virtual_account: "가상계좌",

    // 组件适配通用
    loading: "로딩 중...",
    please_wait: "잠시만 기다려 주세요",
    processing_request: "요청 처리 중",
    success: "성공",
    failed: "실패",
    error: "오류",
    warning: "경고",
    info: "정보",
    completed: "완료",
    pending: "대기 중",
    cancelled: "취소됨",
    expired: "만료됨",
    timeout: "시간 초과",

    // 通用操作
    cancel: "취소",
    close: "닫기",
    save: "저장",
    submit: "제출",
    delete: "삭제",
    edit: "수정",
    add: "추가",
    remove: "제거",
    search: "검색",
    filter: "필터",
    sort: "정렬",
    refresh: "새로고침",
    retry: "재시도",
    back: "뒤로",
    next: "다음",
    previous: "이전",
    continue: "계속",
    finish: "완료",
    skip: "건너뛰기",

    // 通用提示
    required_field: "필수 입력 항목입니다",
    invalid_input: "입력이 올바르지 않습니다",
    please_select: "선택해 주세요",
    please_enter: "입력해 주세요",
    no_data: "데이터가 없습니다",
    no_results: "결과가 없습니다",
    operation_success: "작업이 성공했습니다",
    operation_failed: "작업이 실패했습니다",
    save_success: "저장되었습니다",
    save_failed: "저장에 실패했습니다",
    delete_success: "삭제되었습니다",
    delete_failed: "삭제에 실패했습니다",
    update_success: "업데이트되었습니다",
    update_failed: "업데이트에 실패했습니다",

    // 确认对话框
    confirm_delete: "삭제하시겠습니까?",
    confirm_cancel: "취소하시겠습니까?",
    confirm_submit: "제출하시겠습니까?",
    cannot_undo: "이 작업은 되돌릴 수 없습니다",

    // 时间相关
    today: "오늘",
    yesterday: "어제",
    tomorrow: "내일",
    this_week: "이번 주",
    this_month: "이번 달",
    last_week: "지난 주",
    last_month: "지난 달",

    // 数量单位
    total: "합계",
    subtotal: "소계",
    amount: "금액",
    quantity: "수량",
    price: "가격",
    discount: "할인",
    tax: "세금",
    fee: "수수료",

    // 网络相关
    network_error: "네트워크 오류",
    connection_failed: "연결 실패",
    request_timeout: "요청 시간 초과",
    server_error: "서버 오류",
    please_check_network: "네트워크 연결을 확인해 주세요",

    // 表单验证
    too_short: "너무 짧습니다",
    too_long: "너무 깁니다",
    invalid_format: "형식이 올바르지 않습니다",
    must_be_number: "숫자여야 합니다",
    must_be_positive: "양수여야 합니다",
    out_of_range: "범위를 벗어났습니다",

    // 文件操作
    upload: "업로드",
    download: "다운로드",
    file: "파일",
    image: "이미지",
    document: "문서",
    attachment: "첨부파일",
    select_file: "파일 선택",
    file_too_large: "파일이 너무 큽니다",
    invalid_file_type: "파일 형식이 올바르지 않습니다",
    upload_success: "업로드되었습니다",
    upload_failed: "업로드에 실패했습니다",

    // 分页
    page: "페이지",
    per_page: "개/페이지",
    first_page: "첫 페이지",
    last_page: "마지막 페이지",
    showing: "표시 중",
    of: "/",
    items: "개",

    // 状态标签
    active: "활성",
    inactive: "비활성",
    enabled: "사용",
    disabled: "사용 안 함",
    online: "온라인",
    offline: "오프라인",
    available: "이용 가능",
    unavailable: "이용 불가",
    in_stock: "재고 있음",
    out_of_stock: "품절",

    // 通知消息
    notification: "알림",
    message: "메시지",
    alert: "경고",
    reminder: "리마인더",
    new_message: "새 메시지",
    no_notifications: "알림이 없습니다",
    mark_as_read: "읽음으로 표시",
    mark_all_read: "모두 읽음으로 표시",

    // 权限相关
    permission_denied: "권한이 거부되었습니다",
    access_denied: "접근이 거부되었습니다",
    unauthorized: "인증되지 않았습니다",
    forbidden: "금지됨",
    not_found: "찾을 수 없음",
    page_not_found: "페이지를 찾을 수 없습니다",

    // 数据操作
    view: "보기",
    view_details: "상세 보기",
    show_more: "더 보기",
    show_less: "접기",
    expand: "펼치기",
    collapse: "접기",
    select_all: "전체 선택",
    deselect_all: "선택 해제",
    clear: "지우기",
    reset: "초기화",
    apply: "적용",

    // 导出导入
    export: "내보내기",
    import: "가져오기",
    export_csv: "CSV 내보내기",
    export_excel: "Excel 내보내기",
    export_pdf: "PDF 내보내기",
    print: "인쇄",

    // 其他常用
    yes: "예",
    no: "아니오",
    ok: "확인",
    done: "완료",
    all: "전체",
    none: "없음",
    other: "기타",
    optional: "선택",
    required: "필수",
    default: "기본값",
    custom: "사용자 지정",
    auto: "자동",
    manual: "수동"
  }
}
