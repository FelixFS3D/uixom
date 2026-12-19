const nodemailer = require('nodemailer');
const logger = require('../config/logger');
const { email: emailConfig } = require('../config');

let transporter = null;

const getTransporter = () => {
  if (!emailConfig.enabled) return null;
  if (transporter) return transporter;

  transporter = nodemailer.createTransport({
    host: emailConfig.host,
    port: emailConfig.port,
    secure: emailConfig.secure,
    requireTLS: emailConfig.requireTLS,
    auth: {
      user: emailConfig.user,
      pass: emailConfig.pass,
    },
  });

  return transporter;
};

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
})[character]);

const emailLayout = (title, content) => `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} - UIXOM</title>
  </head>
  <body style="margin:0;padding:0;background:#fafafa;color:#111111;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#fafafa;">
      <tr><td align="center" style="padding:32px 16px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #dddddd;">
          <tr><td style="background:#111111;padding:28px 32px;color:#ffffff;font-size:24px;font-weight:bold;letter-spacing:2px;">UIXOM</td></tr>
          <tr><td style="padding:40px 32px;font-size:16px;line-height:1.6;">
            ${content}
          </td></tr>
          <tr><td style="background:#111111;padding:28px 32px;color:#cccccc;font-size:13px;line-height:1.6;">
            <strong style="color:#ffffff;">UIXOM</strong><br>
            Woodbridge, Suffolk, United Kingdom<br>
            <a href="mailto:hello@uixom.com" style="color:#22d3ee;">hello@uixom.com</a>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
  </html>
`;

const details = (request, includeContact) => `
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top:1px solid #dddddd;border-bottom:1px solid #dddddd;margin:28px 0;">
    ${includeContact ? `
      <tr><td style="padding:14px 0;border-bottom:1px solid #dddddd;"><strong>Name:</strong> ${escapeHtml(request.name)}</td></tr>
      <tr><td style="padding:14px 0;border-bottom:1px solid #dddddd;"><strong>Email:</strong> ${escapeHtml(request.email)}</td></tr>
    ` : ''}
    ${request.phone ? `<tr><td style="padding:14px 0;border-bottom:1px solid #dddddd;"><strong>Phone:</strong> ${escapeHtml(request.phone)}</td></tr>` : ''}
    <tr><td style="padding:14px 0;"><strong>Project:</strong><br>${escapeHtml(request.description).replace(/\r?\n/g, '<br>')}</td></tr>
  </table>
`;

const button = (href, label) => `
  <a href="${escapeHtml(href)}" style="display:inline-block;background:#22d3ee;color:#111111;padding:14px 22px;text-decoration:none;font-weight:bold;">${label}</a>
`;

const buildInternalEmail = (request) => ({
  from: emailConfig.from,
  to: emailConfig.teamRecipients.join(', '),
  subject: `New enquiry from ${request.name}`,
  text: `New enquiry received:\n\nName: ${request.name}\nEmail: ${request.email}\n${request.phone ? `Phone: ${request.phone}\n` : ''}Project: ${request.description}\n\nReference: ${request._id}`,
  html: emailLayout('New enquiry', `
    <p style="margin:0 0 16px;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">New enquiry</p>
    <h1 style="margin:0;font-family:Georgia,serif;font-size:32px;font-weight:normal;line-height:1.2;">A new project enquiry.</h1>
    ${details(request, true)}
    <p style="color:#555555;font-size:14px;">Reference: ${escapeHtml(request._id)}</p>
    ${button(`mailto:${encodeURIComponent(request.email)}?subject=Re%3A%20Your%20UIXOM%20enquiry`, 'Reply to client')}
  `),
});

const buildClientEmail = (request) => {
  if (!request.email) return null;

  return {
    from: emailConfig.from,
    to: request.email,
    replyTo: emailConfig.replyTo || emailConfig.from,
    subject: 'Thank you for your enquiry | UIXOM',
    text: `Hello ${request.name},\n\nThank you for contacting UIXOM. We have received your enquiry and will reply to this email.\n\nYour enquiry:\n${request.phone ? `Phone: ${request.phone}\n` : ''}Project: ${request.description}\n\nUIXOM`,
    html: emailLayout('Thank you for your enquiry', `
      <p style="margin:0 0 16px;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">Enquiry received</p>
      <h1 style="margin:0 0 24px;font-family:Georgia,serif;font-size:32px;font-weight:normal;line-height:1.2;">Thank you for getting in touch.</h1>
      <p>Hello ${escapeHtml(request.name)},</p>
      <p>We have received your enquiry and will reply to this email. Here is a copy of the details you sent us:</p>
      ${details(request, false)}
      <p>If you would like to add anything, simply reply to this email.</p>
      ${button(emailConfig.websiteUrl || 'https://uixom.com', 'Visit UIXOM')}
    `),
  };
};

exports.sendNewRequestNotifications = async (request) => {
  if (!emailConfig.enabled) {
    logger.warn('Email service not configured. Skipping email notifications.');
    return;
  }

  try {
    const transport = getTransporter();
    if (!transport) return;

    const messages = [buildInternalEmail(request)];
    const clientEmail = buildClientEmail(request);
    if (clientEmail) messages.push(clientEmail);

    await Promise.all(messages.map((msg) => transport.sendMail(msg)));
    logger.info(`Emails sent for request ${request._id}`);
  } catch (err) {
    logger.error(`Error sending email notification: ${err.message}`);
  }
};
