import nodemailer from 'nodemailer';

const DISPOSABLE_DOMAINS = new Set([
    'example.com', 'test.com', 'mailinator.com', 'guerrillamail.com',
    'tempmail.com', '10minutemail.com', 'yopmail.com', 'sharklasers.com', 'trashmail.com',
]);

function filterSafeRecipients(receipts) {
    const list = Array.isArray(receipts) ? receipts : String(receipts || '').split(',');
    return list
        .map((e) => String(e || '').trim())
        .filter((e) => {
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)) return false;
            const [local, dom] = e.toLowerCase().split('@');
            if (DISPOSABLE_DOMAINS.has(dom)) return false;
            if (dom === 'gmail.com' && (local.match(/\./g) || []).length >= 4) return false;
            return true;
        });
}

export async function sendEmailNotification(receipts, title, subject, html) {
    const safeTo = filterSafeRecipients(receipts);
    if (safeTo.length === 0) {
        return { skipped: true, reason: 'no_safe_recipients' };
    }
    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: {
            user: process.env.EMAIL_TITLE,
            pass: process.env.EMAIL_PASS,
        },
    });
    const mailOptions = {
        from: process.env.SENDER,
        to: safeTo.join(', '),
        subject: subject,
        html: html,
    };
    await transporter.sendMail(mailOptions);
    return { sent: true, count: safeTo.length };
}