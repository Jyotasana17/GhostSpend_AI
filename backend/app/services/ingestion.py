from __future__ import annotations

import csv
import io
from collections import Counter
from typing import Any


REQUIRED_COLUMNS = {
    "vendor_name",
    "vendor",
    "invoice_number",
    "invoice_id",
    "amount",
    "total_amount",
    "order_value",
    "currency",
    "promised_date",
    "delivered_date",
}


def detect_pii(raw_text: str) -> list[str]:
    matches: list[str] = []
    email_pattern = r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}"
    phone_pattern = r"(?:\+?\d{1,3}[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}"
    card_pattern = r"\b(?:\d[ -]?){13,19}\b"
    for pattern in (email_pattern, phone_pattern, card_pattern):
        import re

        for match in re.findall(pattern, raw_text):
            matches.append(match)
    return matches


def parse_csv_text(csv_text: str) -> list[dict[str, Any]]:
    if not csv_text:
        return []

    buffer = io.StringIO(csv_text)
    reader = csv.DictReader(buffer)
    rows: list[dict[str, Any]] = []
    for row in reader:
        normalized: dict[str, Any] = {}
        for key, value in row.items():
            normalized[str(key).strip()] = value
        rows.append(normalized)
    return rows


def validate_rows(rows: list[dict[str, Any]]) -> list[str]:
    errors: list[str] = []
    if not rows:
        return ["The uploaded file did not produce any rows."]

    for index, row in enumerate(rows, start=2):
        if not any(row.values()):
            continue
        amount_candidates = [row.get("amount"), row.get("total_amount"), row.get("order_value")]
        if all(v in (None, "") for v in amount_candidates):
            errors.append(f"Row {index}: missing financial amount field.")

    duplicates = [item for item, count in Counter(row.get("invoice_number") or row.get("invoice_id") or "" for row in rows if row).items() if count > 1]
    if duplicates:
        errors.append(f"Duplicate invoice identifiers detected: {', '.join(sorted(set(duplicates))[:5])}")

    return errors


def normalize_rows(rows: list[dict[str, Any]]) -> list[dict[str, Any]]:
    normalized: list[dict[str, Any]] = []
    for row in rows:
        cleaned = {}
        for key, value in row.items():
            cleaned[str(key).strip()] = str(value).strip() if value is not None else value
        cleaned.setdefault("vendor_name", cleaned.get("vendor") or cleaned.get("supplier_name") or "Unknown vendor")
        cleaned.setdefault("amount", cleaned.get("total_amount") or cleaned.get("order_value") or "0")
        normalized.append(cleaned)
    return normalized


def ingest_csv(csv_text: str) -> dict[str, Any]:
    rows = parse_csv_text(csv_text)
    normalized_rows = normalize_rows(rows)
    validation_errors = validate_rows(normalized_rows)
    pii = detect_pii(csv_text)
    return {
        "rows": normalized_rows,
        "row_count": len(normalized_rows),
        "pii_detected": pii,
        "validation_errors": validation_errors,
        "accepted": not validation_errors,
    }
