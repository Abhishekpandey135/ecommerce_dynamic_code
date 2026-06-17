import nodemailer from 'nodemailer';

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

export const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: `"${process.env.FROM_NAME || 'BohoBlockPrinted'}" <${process.env.FROM_EMAIL}>`,
      to,
      subject,
      html,
      text,
    });
    return true;
  } catch (error) {
    console.error('Email send error:', error.message);
    return false;
  }
};

export const sendOTPEmail = async (email, otp, name) => {
  const html = `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; padding: 40px; background: #F8F2EB;">
      <h1 style="color: #B8860B; text-align: center;">BohoBlockPrinted</h1>
      <p style="color: #3D2C22;">Dear ${name},</p>
      <p style="color: #3D2C22;">Your verification code is:</p>
      <h2 style="color: #A86A3D; text-align: center; letter-spacing: 8px; font-size: 32px;">${otp}</h2>
      <p style="color: #3D2C22;">This code expires in 10 minutes.</p>
      <p style="color: #C97B63; text-align: center; font-style: italic;">Handcrafted With Soul</p>
    </div>
  `;
  return sendEmail({ to: email, subject: 'Verify Your Email - BohoBlockPrinted', html });
};

export const sendPasswordResetEmail = async (email, resetUrl, name) => {
  const html = `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; padding: 40px; background: #F8F2EB;">
      <h1 style="color: #B8860B; text-align: center;">BohoBlockPrinted</h1>
      <p style="color: #3D2C22;">Dear ${name},</p>
      <p style="color: #3D2C22;">Click the link below to reset your password:</p>
      <a href="${resetUrl}" style="display: block; text-align: center; background: #A86A3D; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; margin: 20px 0;">Reset Password</a>
      <p style="color: #3D2C22; font-size: 12px;">This link expires in 1 hour.</p>
    </div>
  `;
  return sendEmail({ to: email, subject: 'Password Reset - BohoBlockPrinted', html });
};

export const sendOrderConfirmationEmail = async (email, order, name) => {
  const itemsHtml = order.items.map(item => `
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #D8C3A5;">${item.title}</td>
      <td style="padding: 8px; border-bottom: 1px solid #D8C3A5;">${item.quantity}</td>
      <td style="padding: 8px; border-bottom: 1px solid #D8C3A5;">₹${item.price}</td>
    </tr>
  `).join('');

  const html = `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; padding: 40px; background: #F8F2EB;">
      <h1 style="color: #B8860B; text-align: center;">Order Confirmed</h1>
      <p style="color: #3D2C22;">Dear ${name}, thank you for your order!</p>
      <p style="color: #3D2C22;">Order #${order.orderNumber}</p>
      <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
        <thead><tr style="background: #D8C3A5;">
          <th style="padding: 8px;">Item</th><th style="padding: 8px;">Qty</th><th style="padding: 8px;">Price</th>
        </tr></thead>
        <tbody>${itemsHtml}</tbody>
      </table>
      <p style="color: #A86A3D; font-size: 18px; text-align: right;">Total: ₹${order.total}</p>
    </div>
  `;
  return sendEmail({ to: email, subject: `Order Confirmed #${order.orderNumber}`, html });
};

export const sendAbandonedCartEmail = async (email, name, cartItems) => {
  const html = `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; padding: 40px; background: #F8F2EB;">
      <h1 style="color: #B8860B; text-align: center;">You Left Something Behind</h1>
      <p style="color: #3D2C22;">Dear ${name}, your handcrafted treasures are waiting!</p>
      <p style="color: #3D2C22;">You have ${cartItems.length} item(s) in your cart.</p>
      <a href="${process.env.CLIENT_URL}/cart" style="display: block; text-align: center; background: #C97B63; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; margin: 20px 0;">Complete Your Purchase</a>
    </div>
  `;
  return sendEmail({ to: email, subject: 'Complete Your Order - BohoBlockPrinted', html });
};
