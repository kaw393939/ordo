const SENSITIVE_DATA_CHECKS = [
    {
        label: 'a Social Security number',
        pattern: /\b\d{3}[-\s]?\d{2}[-\s]?\d{4}\b/
    },
    {
        label: 'a card or account number',
        pattern: /\b(?:\d[ -]?){13,19}\b/
    },
    {
        label: 'high-risk identity or account information',
        pattern: /\b(ssn|social security|password|passcode|pin|routing number|account number|medicare number|medical record)\b/i
    }
];

export function sensitiveDataIssue(value = '') {
    return SENSITIVE_DATA_CHECKS.find((check) => check.pattern.test(value));
}

export function sensitiveDataMessage(issue) {
    return `Please remove ${issue.label} before sending. Mike can start with general facts, photos, item notes, bills, and property details without collecting that information here.`;
}
