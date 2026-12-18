// أدوات مشتركة بين الصفحات
(function () {
  const cfg = window.APP_CONFIG || {};
  const configured = cfg.SUPABASE_URL && !cfg.SUPABASE_URL.includes("YOUR-PROJECT") &&
                     cfg.SUPABASE_ANON_KEY && !cfg.SUPABASE_ANON_KEY.includes("YOUR-ANON");

  const db = configured && window.supabase
    ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, { auth: { persistSession: false } })
    : null;

  // تحويل الأرقام العربية/الفارسية إلى إنكليزية
  function toLatinDigits(s) {
    return String(s || "")
      .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
      .replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
  }

  // تنظيف رقم الهاتف العراقي إلى صيغة واتساب الدولية 9647XXXXXXXXX
  function normalizeIraqiPhone(raw) {
    let p = toLatinDigits(raw).replace(/\D/g, "");
    if (p.startsWith("00")) p = p.slice(2);
    if (p.startsWith("9640")) p = "964" + p.slice(4);       // 96407... خطأ شائع
    if (p.startsWith("07")) p = "964" + p.slice(1);          // 07xx → 9647xx
    else if (p.startsWith("7") && p.length === 10) p = "964" + p; // 7xx بدون صفر
    return p;
  }

  function isValidIraqiMobile(raw) {
    return /^9647\d{9}$/.test(normalizeIraqiPhone(raw));
  }

  function escapeHtml(s) {
    return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function fillTemplate(tpl, o) {
    return String(tpl)
      .replaceAll("{name}", o.customer_name ?? "")
      .replaceAll("{code}", o.code ?? "")
      .replaceAll("{qty}", o.qty ?? "")
      .replaceAll("{area}", o.area ?? "")
      .replaceAll("{phone}", o.phone ?? "");
  }

  function waLink(phone, text) {
    return "https://wa.me/" + normalizeIraqiPhone(phone) + "?text=" + encodeURIComponent(text);
  }

  function formatPrice(n) {
    if (n === null || n === undefined || n === "") return "";
    return Number(n).toLocaleString("en-US") + " د.ع";
  }

  function formatDate(iso) {
    const d = new Date(iso);
    return d.toLocaleString("ar-IQ", { hour: "2-digit", minute: "2-digit", day: "numeric", month: "numeric" });
  }

  window.LOL = { cfg, db, configured, toLatinDigits, normalizeIraqiPhone, isValidIraqiMobile,
                 escapeHtml, fillTemplate, waLink, formatPrice, formatDate };
})();
