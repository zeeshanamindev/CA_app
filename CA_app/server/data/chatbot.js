const stopWords = new Set([
  "a", "an", "and", "are", "can", "do", "does", "for", "from", "how", "i", "in", "is", "it", "me",
  "of", "on", "or", "please", "the", "there", "to", "we", "what", "when", "where", "which", "who",
  "with", "you", "your", "about", "tell", "more", "much", "many", "get", "want", "need", "would",
]);

const normalize = (value) => value.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, " ").replace(/\s+/g, " ").trim();
const matches = (question, terms) => terms.some((term) => question.includes(term));

const services = [
  {
    terms: ["nri", "non resident", "nre", "nro", "dtAA", "double taxation", "foreign income"],
    reply: "We assist NRIs with Indian income-tax filing, DTAA matters, property sale TDS, Form 15CA/15CB remittances, and tax notices. Please share your country of residence and the Indian income or transaction involved. Read more on the [NRI tax page](/services/nri-income-tax).",
  },
  {
    terms: ["startup", "company setup", "incorporation", "incorporate", "pvt ltd", "private limited", "llp", "opc", "business setup"],
    reply: "We support company and LLP incorporation, startup tax planning, GST/TDS setup, and ongoing ROC compliance. The right structure depends on ownership, funding plans, and how the business will operate. See [Startup Tax & Compliance](/services/startup-tax).",
  },
  {
    terms: ["gst", "goods and services tax", "gst return", "gst registration"],
    reply: "We can help assess GST registration, returns, notices, and ongoing compliance. The exact requirement depends on your business activity, turnover, state, and transaction types. Share those details through the [contact form](/contact).",
  },
  {
    terms: ["audit", "assurance", "statutory audit", "internal audit"],
    reply: "Audit and assurance requirements depend on your entity type, turnover, and applicable rules. Please share your entity type and financial year through the [contact form](/contact) so the team can confirm the scope.",
  },
  {
    terms: ["virtual cfo", "bookkeeping", "accounting", "accounts", "finance operations"],
    reply: "The firm can discuss accounting support, reporting, compliance coordination, and Virtual CFO services based on your business needs. Use the [contact form](/contact) to describe your current finance setup.",
  },
  {
    terms: ["notice", "income tax notice", "cpc", "rectification", "assessment", "scrutiny"],
    reply: "For a tax notice or CPC issue, note the notice section, response deadline, assessment year, and what action you have already taken. Please do not share passwords or PINs. You can send the details through the [contact form](/contact).",
  },
];

export function answerCAQuestion(rawQuestion) {
  const question = normalize(rawQuestion);
  if (!question) return "Please type a question about our tax, audit, compliance, or business services.";

  if (/^(hi|hello|hey|good morning|good afternoon|good evening|namaste)(\b| )/.test(question)) {
    return "Hello! I can help with our NRI tax, startup, GST, audit, accounting, and appointment information. What would you like to know?";
  }

  if (matches(question, ["contact", "email", "phone", "call", "whatsapp", "address", "location", "office"])) {
    return "You can reach Vijay R Singh & Co. at info@cavijaysingh.com or +91 98207 23829. Our office is at Office 404, 4th Floor, Vertex Vikas, Andheri East, Mumbai 400069. You can also send a message on the [contact page](/contact).";
  }

  if (matches(question, ["appointment", "meeting", "book a call", "consultation", "schedule", "15 minute"])) {
    return "You can request a 15-minute meeting on our [appointment page](/appointment). Choose an available date and time, then provide your contact details and meeting preference.";
  }

  if (matches(question, ["price", "pricing", "cost", "fee", "fees", "how much", "quote", "quotation"])) {
    return "Fees depend on the scope, records, deadlines, and compliance requirements. We discuss the work and confirm the fee in writing before it begins. Share your requirements through the [contact page](/contact).";
  }

  if (matches(question, ["password", "pin", "otp", "upload document", "upload documents", "documents safe"])) {
    return "Please do not share passwords, PINs, or one-time codes in chat or in an initial enquiry. The team can tell you how to share relevant documents securely after understanding your matter.";
  }

  const service = services.find((item) => matches(question, item.terms.map(normalize)));
  if (service) return service.reply;

  const words = question.split(" ").filter((word) => word.length > 2 && !stopWords.has(word));
  if (words.length && matches(question, ["service", "services", "help", "offer", "work with"])) {
    return "The firm works on NRI income tax, startup tax and compliance, company setup, GST, audit, accounting, and tax notice matters. Tell me which area you need help with, or visit the [contact page](/contact).";
  }

  return "I can help with general information about the firm’s services, fees, appointments, and contact details. For advice on your specific facts, please book a meeting or use the [contact page](/contact).";
}
