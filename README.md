# PromptPay QR Code Generator

[Try it on Netlify](https://adorable-tanuki-333d11.netlify.app/)

Enter a Thai mobile number or national ID linked to PromptPay, then enter the amount in baht and click **สร้าง QR Code**.

I used React and TypeScript for the form. The app uses `promptpay-qr` to prepare the payment data and `qrcode.react` to display it as a QR code. If you edit either field, the old QR code disappears so nobody scans it by mistake.

## Run locally

Install Node.js and npm, then run these commands in a terminal.

```bash
git clone https://github.com/tonywn7895/promptpay-qr-generator.git
cd promptpay-qr-generator
npm install
npm run dev
```

Open the local URL shown in the terminal. To build the site, run `npm run build`. Vite puts the files in `dist`.

## What I tested

I scanned QR codes for both a mobile number and a national ID with a Thai banking app. In both cases, the app showed the expected recipient name and amount.

The form checks the number format and the national ID check digit. It also rejects blank, zero or negative amounts and amounts with more than two decimal places.

Wirot Na La-ead