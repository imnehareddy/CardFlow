# CardFlow | Automated Credit Card Origination System

**CardFlow** is a full-stack credit card origination platform that streamlines the customer application and approval process through automated eligibility checks and virtual card management.

## Project Highlights

- Developed a complete customer application workflow, from registration and authentication to credit card application and activation.
- Implemented automated credit eligibility checks using annual income and credit score validation.
- Integrated business rules to approve or reject applications and allocate Standard and Premium cards based on applicant eligibility.
- Implemented duplicate application prevention to avoid multiple approved applications using the same national ID.
- Developed secure authentication and authorization to ensure customers can access only their own application and card information.
- Implemented virtual card generation with unique card numbers and secure PIN-based activation.
- Built a personalized dashboard to display application status and card information.

## Business Logic

| Condition | Result |
|---|---|
| Credit score below 600 | Application rejected |
| Annual income below ₹20,000 | Application rejected |
| Income ₹20,000–₹79,999 | Standard Card – ₹3,000 limit |
| Income ₹80,000 or above | Premium Card – ₹10,000 limit |

## Application Flow

**Customer Registration → Login → Apply for Card → Eligibility Verification → Approval / Rejection → Card Allocation → Card Activation**

## Project Links

- **Live Frontend:** [CardFlow](https://imnehareddy.github.io/CardFlow/)
- **Source Code:** [GitHub Repository](https://github.com/imnehareddy/CardFlow)

---

**CardFlow** demonstrates the implementation of automated business rules, secure customer workflows, REST API integration, and full-stack application development.