jest.mock('nodemailer', () => ({ createTransport: jest.fn() }));
jest.mock('../config/logger', () => ({ info: jest.fn(), warn: jest.fn(), error: jest.fn() }));
jest.mock('../config', () => ({
  email: {
    enabled: true,
    host: 'smtp.test',
    port: 587,
    secure: false,
    requireTLS: true,
    user: 'user',
    pass: 'password',
    from: 'studio@uixom.com',
    replyTo: 'hello@uixom.com',
    teamRecipients: ['team@uixom.com'],
    websiteUrl: 'https://uixom.com',
  },
}));

const nodemailer = require('nodemailer');
const { sendNewRequestNotifications } = require('../services/emailService');

const sendMail = jest.fn().mockResolvedValue({});
nodemailer.createTransport.mockReturnValue({ sendMail });

beforeEach(() => sendMail.mockClear());

test('sends English notifications with escaped enquiry details', async () => {
  await sendNewRequestNotifications({
    _id: 'request-1',
    name: 'Alex <Test>',
    email: 'alex@example.com',
    phone: '+44 123',
    description: 'First line\n<script>alert("test")</script>',
  });

  expect(sendMail).toHaveBeenCalledTimes(2);
  expect(nodemailer.createTransport).toHaveBeenCalledWith(
    expect.objectContaining({ secure: false, requireTLS: true }),
  );
  const [internal, client] = sendMail.mock.calls.map(([message]) => message);
  expect(internal.to).toBe('team@uixom.com');
  expect(client.to).toBe('alex@example.com');
  expect(client.replyTo).toBe('hello@uixom.com');
  expect(internal.subject).toContain('New enquiry');
  expect(client.subject).toContain('Thank you');
  for (const message of [internal, client]) {
    expect(message.html).toContain('lang="en"');
    expect(message.html).toContain('Alex &lt;Test&gt;');
    expect(message.html).toContain('First line<br>&lt;script&gt;');
    expect(message.html).not.toContain('<script>');
    expect(message.html).not.toContain('linear-gradient');
  }
});

test('only sends the internal notification if the client email is missing', async () => {
  await sendNewRequestNotifications({
    _id: 'request-2',
    name: 'Alex',
    email: '',
    phone: '+44 123',
    description: 'A project',
  });

  expect(sendMail).toHaveBeenCalledTimes(1);
});

test('omits phone details when no phone number was provided', async () => {
  await sendNewRequestNotifications({
    _id: 'request-3',
    name: 'Alex',
    email: 'alex@example.com',
    description: 'A project',
  });

  expect(sendMail).toHaveBeenCalledTimes(2);
  for (const [message] of sendMail.mock.calls) {
    expect(message.text).not.toContain('Phone:');
    expect(message.html).not.toContain('Phone:');
    expect(message.html).not.toContain('undefined');
  }
});
