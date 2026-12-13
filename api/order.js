
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const token = process.env.BOT_TOKEN;

    const admins = (process.env.ADMIN_ID || "")
      .split(",")
      .map(id => id.trim())
      .filter(Boolean);

    if (!token || admins.length === 0) {
      return res.status(500).json({
        success: false,
        message: "Server configuration error"
      });
    }

    const { name, phone, service, description } = req.body || {};

    if (
      typeof name !== "string" ||
      typeof phone !== "string" ||
      typeof service !== "string" ||
      !name.trim() ||
      !phone.trim() ||
      !service.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "اطلاعات ضروری کامل نیست."
      });
    }

    const clean = value =>
      String(value || "").trim().slice(0, 1000);

    const message =
      "🌙 <b>درخواست جدید راز ماه</b>\n\n" +
      "👤 نام: " + escapeHTML(clean(name)) + "\n" +
      "📱 تلفن: " + escapeHTML(clean(phone)) + "\n" +
      "✨ خدمت: " + escapeHTML(clean(service)) + "\n" +
      "📝 توضیحات: " +
      escapeHTML(clean(description) || "بدون توضیحات");

    const results = await Promise.all(
      admins.map(chatId =>
        fetch(
          `https://api.telegram.org/bot${token}/sendMessage`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              chat_id: chatId,
              text: message,
              parse_mode: "HTML"
            })
          }
        )
        .then(async response => {
          const data = await response.json();
          return response.ok && data.ok;
        })
        .catch(() => false)
      )
    );

    if (!results.some(Boolean)) {
      return res.status(502).json({
        success: false,
        message: "ارسال پیام به مدیران ناموفق بود."
      });
    }

    return res.status(200).json({
      success: true,
      message: "درخواست ثبت شد."
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "خطای سرور"
    });
  }
};

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
