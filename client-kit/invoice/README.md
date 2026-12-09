# Invoice template

Use this for clients who pay by PayPal, Venmo or Cash App. For card or bank payments, send the invoice from **Stripe Invoicing** instead: Stripe makes its own invoice with a "Pay" button. Put the same "How to pay" lines in Stripe's memo field.

`example-founding-deposit.pdf` is a filled-in example for a made-up program: the $1,500 Founding package with a 50% deposit.

## Making an invoice (5 minutes)
1. Copy `invoice.html` and name the copy after the invoice number (e.g. `BC-2027-001.html`).
2. Open it in a text editor and change **only** the `INVOICE` block at the bottom: number, dates, who it's billed to, items, deposit, and your PayPal link once you have it.
3. Open the file in Chrome, then Print, then **Save as PDF**. Turn on "Background graphics" and set margins to "None".
4. Email the PDF to the client and log it in your money sheet (`business/setup-checklist.md`, section 1.7).

## Usual invoices for one project
| Invoice | When | Amount (Founding) | Amount (Program Package) |
|---|---|---|---|
| Deposit | when the agreement is signed | $750 | $1,750 |
| Balance | on launch, before handing over logins | $750 | $1,750 |
| Monthly Plan | the 1st of each month | $400 | $400 |

Use these splits unless the signed project agreement says otherwise. For the balance invoice, set `payNow` to `null` and `paid` to the deposit amount.

## Rules
- **Never reuse an invoice number.** Count up: BC-2027-001, BC-2027-002, ...
- **The founding discount is for an honest testimonial, not a positive one.** The line on the invoice says so. FTC rules don't allow a discount that depends on a good review.
- **Every payment goes into an account a parent owns.** See `business/setup-checklist.md`, section 1.5.
- **Your PayPal line is still a placeholder.** Fill it in once you have the PayPal account's email or paypal.me link.
