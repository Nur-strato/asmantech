/* Пересылка новой заявки в Telegram, чтобы она не потерялась, даже если сервер перезапустится.
   Включается двумя переменными окружения в Vercel:
     TELEGRAM_BOT_TOKEN       — токен бота от @BotFather;
     TELEGRAM_LEADS_CHAT_ID   — ID чата или группы, куда слать заявки (бот должен быть в этой группе).
   Если переменных нет — ничего не делает. Ошибка Telegram не ломает отправку формы. */

type LeadForTelegram = {
    clientName: string;
    fullPhone: string;
    serviceName: string;
    aboutDetails?: string;
    contactPreference: "message" | "call";
};

const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c] as string);

export async function notifyTelegram(lead: LeadForTelegram): Promise<void> {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_LEADS_CHAT_ID;
    if (!token || !chatId) return;

    const lines = [
        "<b>Новая заявка с сайта</b>",
        `Имя: ${esc(lead.clientName)}`,
        `Телефон: ${esc(lead.fullPhone)}`,
        `Услуга: ${esc(lead.serviceName)}`,
        `Связь: ${lead.contactPreference === "call" ? "позвонить" : "написать"}`,
    ];
    if (lead.aboutDetails) lines.push(`Задача: ${esc(lead.aboutDetails.slice(0, 1500))}`);

    try {
        const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: chatId, text: lines.join("\n"), parse_mode: "HTML", disable_web_page_preview: true }),
            signal: AbortSignal.timeout(5000),
        });
        if (!res.ok) console.error("Telegram notify failed:", res.status, await res.text());
    } catch (e) {
        console.error("Telegram notify error:", e);
    }
}
