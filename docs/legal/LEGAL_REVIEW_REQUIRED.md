# Legal review required

Status: informational draft. No legal professional has approved these pages.

Before publishing `/privacy` or `/terms` as final legal documents, the owner must confirm the following from primary records and operating practice:

- Legal operator name, business form, address, tax registration and authorized contact. Do not infer these from the ALVRYX brand.
- Applicable jurisdictions and governing law. Do not choose a jurisdiction based only on the visitor's language or the developer's location.
- Actual account, cookie, log, IP address, user-agent, support-message and analytics data flows; purposes, retention, processors, transfer locations and user rights.
- Authentication architecture and account lifecycle. The current application code uses in-memory server maps for users, sessions, rate limiting and reset tokens. This is not Firebase Auth and is not durable across process restarts or multiple instances. Password reset delivery is not evidenced as implemented.
- Product-by-product licenses, ownership, third-party notices, redistribution terms, API limits, availability and warranty language.
- Whether support submissions are stored or sent. The current support flow must be checked against its API before describing it as a functioning ticketing service.
- Contact and complaint channels required by applicable law.

## Known technical facts from source inspection

- Firebase project `alero-company-works` exists and Firebase Auth is enabled in the project, but the inspected website auth handlers use the custom server implementation in `src/lib/server/auth.ts`.
- Users, sessions and password-reset tokens are held in process memory. This means production behavior can change on restart or across instances.
- A secure cookie does not by itself provide durable identity storage, verified email, password reset delivery, or a complete privacy program.
- The configured public Render hostname observed in the service listing is `alvryx-core.onrender.com`; no custom domain or Firebase Authorized Domains list was verified.

Do not remove the draft notices from legal routes until the owner supplies the missing business facts and the documents receive appropriate legal review.
