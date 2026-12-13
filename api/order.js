
module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "متد درخواست مجاز نیست."
    });
  }

  try {
    const token = process.env.BOT_TOKEN;
    const adminValue = process.env.ADMIN_ID;

    if (!token || !adminValue) {
      return res.status(500).json({
        success: false,
        message: "تنظیمات ربات در سرور کامل نیست."
      });
    }

    const admins = adminValue
      .split(",")
      .map(id => id.trim())
      .filter(Boolean);

    const { name, phone, service, description } = req.body || {};

    if (!name || !phone || !service) {
      return res.status(400).json({
        success: false,
        message: "لطفاً نام، شماره تماس و خدمت را وارد کنید."
      });
    }

    const safe = value => String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    const message =
      "🌙 <b>درخواست جدید از سایت راز ماه</b>\n\n" +
      "👤 نام: " + safe(name) + "\n" +
      "📞 شماره تماس: " + safe(phone) + "\n" +
      "✨ خدمت: " + safe(service) + "\n" +
      "📝 توضیحات: " + safe(description || "بدون توضیحات");

    const results = await Promise.all(
      admins.map(async adminId => {
        const response = await fetch(
          `https://api.telegram.org/bot${token}/sendMessage`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              chat_id: adminId,
              text: message,
              parse_mode: "HTML"
            })
          }
        );

        const data = await response.json();
        return data.ok === true;
      })
    );

    if (!results.some(Boolean)) {
      return res.status(502).json({
        success: false,
        message: "ارسال پیام به تلگرام ناموفق بود."
      });
    }

    return res.status(200).json({
      success: true,
      message: "درخواست با موفقیت ارسال شد."
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "خطای داخلی سرور رخ داد."
    });
  }
};
