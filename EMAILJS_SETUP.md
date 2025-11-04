# EmailJS Setup Instructions

## Overview
This portfolio uses EmailJS to send email notifications when someone fills out the contact form. You'll receive an email notification each time someone submits the form.

## Setup Steps

### 1. Create an EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (free tier allows 200 emails/month)

### 2. Create an Email Service
1. In EmailJS dashboard, go to **Email Services** (left sidebar)
2. Click **Add New Service** (or **+ Add Service** button)
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions to connect your email account
5. **Copy the Service ID** - it looks like `service_xxxxxxxxx`
   - You'll see it in the service card after creation
   - Or click on the service to view details

### 3. Create an Email Template
1. Go to **Email Templates** in the dashboard (left sidebar)
2. Click **Create New Template** (or **+ Add New Template** button)
3. Use the following template structure:

**Template Name:** Contact Form Submission

**Subject:** New Contact Form Submission from Portfolio

**Content:**
```
New message received from your portfolio!

Name: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

---
Sent from your portfolio contact form
```

4. Click **Save** at the top
5. **Copy the Template ID** - it looks like `template_xxxxxxxxx`
   - You'll see it in the template card after creation
   - Or click on the template to view details

### 4. Get Your Public Key
1. Go to **Account** (left sidebar) → **General** tab
2. Scroll down to find **Public Key** section
3. Click the copy icon or select and copy the **Public Key**
   - It's a long string of characters (like `AbCdEf1234567890...`)

### 5. Configure Your Portfolio

**Option A: Using Environment Variables (Recommended)**

1. Create a `.env` file in your project root (same folder as `package.json`)
2. Add your credentials:
   ```env
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
   ```
3. Replace the placeholder values with your actual credentials from steps 2-4
4. **Important:** Restart your development server after creating/updating `.env`

**Option B: Direct Configuration**

1. Open `src/components/Contact.jsx`
2. Find these lines (around line 20-22):
   ```javascript
   const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID'
   const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID'
   const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
   ```
3. Replace the fallback values (`'YOUR_SERVICE_ID'`, etc.) with your actual credentials:
   ```javascript
   const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_xxxxxxxxx'
   const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_xxxxxxxxx'
   const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key_here'
   ```

### 6. Update Your Email Address
1. In `src/components/Contact.jsx`, find line 51:
   ```javascript
   to_email: 'aniket.prajapati@example.com', // Your email address - update this!
   ```
2. Replace with your actual email address where you want to receive notifications:
   ```javascript
   to_email: 'your-email@example.com', // Your email address
   ```

### 7. Test the Form
1. Save the file and test the contact form
2. Fill out the form and submit
3. Check your email inbox for the notification

## Template Variables
The form sends these variables to EmailJS:
- `from_name`: Sender's name
- `from_email`: Sender's email address
- `subject`: Message subject
- `message`: Message content
- `to_email`: Your email address (for reference in template)

## Troubleshooting
- **Emails not sending?** Check browser console for errors
- **Check EmailJS dashboard** for delivery status
- **Verify credentials** are correct in Contact.jsx
- **Free tier limits:** 200 emails/month (upgrade if needed)

## Security Note
EmailJS Public Key is safe to expose in frontend code. However, for production, consider:
- Using environment variables for credentials
- Adding rate limiting
- Implementing CAPTCHA for spam protection

## Alternative: Environment Variables (Recommended for Production)
Create a `.env` file in the project root:
```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Then update Contact.jsx to use:
```javascript
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
```

