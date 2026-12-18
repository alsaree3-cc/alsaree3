// ============================================
//  إعدادات الربط مع Supabase
//  من: Supabase > Project Settings > API
// ============================================
window.APP_CONFIG = {
  SUPABASE_URL: "https://nhybxwjbnjjdvmfbakxx.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_f_OI2OHYIJ-dsvKC3x_dog_MdNzZ65z",

  // اسم يظهر في أعلى صفحة الحجز (اختياري)
  APP_NAME: "حجزلي",

  // كل كم ثانية تتحدث قائمة الطلبات تلقائياً في لوحة البائع
  AUTO_REFRESH_SECONDS: 10,

  // المتجر الافتراضي إذا فتح الزبون الرابط بدون ?s=
  DEFAULT_SLUG: "live",

  // ===== الأسعار (تظهر بصفحة /pricing وبلوحة المالك) =====
  TRIAL_DAYS: 7,          // أيام التجربة المجانية
  MONTHLY_PRICE: 15000,   // الاشتراك الشهري بالدينار
  FOUNDER_PRICE: 10000,   // عرض أول البايعين بالدينار شهرياً
  FOUNDER_SEATS: 10,      // عدد البايعين المشمولين بالعرض

  // رقم واتساب المالك لزر "اطلب تجربتك" بصفحة الأسعار (مثال: "07701234567"). فارغ = الزر يختفي
  OWNER_WHATSAPP: "",
};
