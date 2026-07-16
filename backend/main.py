from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import easyocr
from PIL import Image
import numpy as np
import joblib
from pyzbar.pyzbar import decode
import cv2
import re
from urllib.parse import urlparse

app = FastAPI()

# Allow frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load OCR model
reader = easyocr.Reader(['en'])

# Load ML model
model = joblib.load("saved_model/scam_model.pkl")

# Load vectorizer
vectorizer = joblib.load("saved_model/vectorizer.pkl")

def analyze_url(url):

    suspicious = False
    reasons = []

    parsed = urlparse(url)
    domain = parsed.netloc.lower()

    suspicious_words = [
        "login",
        "verify",
        "bank",
        "free",
        "gift",
        "claim",
        "reward",
        "upi",
        "payment",
        "win",
        "offer",
    ]

    shorteners = [
        "bit.ly",
        "tinyurl",
        "goo.gl",
        "t.co",
        "rb.gy",
    ]

    # Suspicious keywords
    for word in suspicious_words:
        if word in url.lower():
            suspicious = True
            reasons.append(f"Contains suspicious word: {word}")

    # URL shortener
    for short in shorteners:
        if short in domain:
            suspicious = True
            reasons.append("Uses URL shortener")

    # IP Address URL
    ip_pattern = r"(\d{1,3}\.){3}\d{1,3}"

    if re.search(ip_pattern, domain):
        suspicious = True
        reasons.append("Uses IP address instead of domain")

    # Strange domain endings
    suspicious_tlds = [".xyz", ".top", ".click", ".gq"]

    for tld in suspicious_tlds:
        if domain.endswith(tld):
            suspicious = True
            reasons.append(f"Suspicious domain ending: {tld}")

    return {
        "url": url,
        "suspicious": suspicious,
        "reasons": reasons
    }

@app.get("/")
def home():
    return {"message": "ScamShield AI Backend Running"}

@app.post("/extract-text")
async def extract_text(file: UploadFile = File(...)):

    image = Image.open(file.file).convert("RGB")
    image_np = np.array(image)

    # QR Detection
    qr_codes = decode(image_np)

    detected_qr_data = []

    for qr in qr_codes:
        qr_text = qr.data.decode("utf-8")
        detected_qr_data.append(qr_text)

    # OCR Extraction
    results = reader.readtext(image_np)

    extracted_text = " ".join([result[1] for result in results])
    # Extract URLs from OCR text
    # OCR Cleanup
    cleaned_text = extracted_text.lower()

    cleaned_text = cleaned_text.replace("Il", "//")
    cleaned_text = cleaned_text.replace(" click", ".click")
    cleaned_text = cleaned_text.replace(" xyz", ".xyz")
    cleaned_text = cleaned_text.replace(" top", ".top")
    cleaned_text = cleaned_text.replace("il", "//")
    cleaned_text = cleaned_text.replace("|", "/")

    # Extract URLs from cleaned OCR text
    found_urls = re.findall(
        r'https?://\S+|www\.\S+',
        cleaned_text
    )

    # ML Prediction
    transformed_text = vectorizer.transform([extracted_text])

    prediction = model.predict(transformed_text)[0]

    probability = model.predict_proba(transformed_text)[0][1]

    scam_score = round(probability * 100, 2)

    # Suspicious keywords
    suspicious_keywords = [
        "win",
        "prize",
        "urgent",
        "click",
        "limited offer",
        "free",
        "money",
        "reward",
        "bank",
        "otp",
        "verify",
        "password",
        "claim",
    ]

    detected_keywords = []

    lower_text = cleaned_text

    for keyword in suspicious_keywords:
        if keyword in lower_text:
            detected_keywords.append(keyword)


    url_analysis = []

    # Analyze OCR URLs
    for url in found_urls:
        url_analysis.append(analyze_url(url))

    # Analyze QR URLs
    for qr in detected_qr_data:
        url_analysis.append(analyze_url(qr))

    # QR Scam Detection
    qr_warning = False

    suspicious_qr_words = [
        "login",
        "verify",
        "bank",
        "free",
        "gift",
        "claim",
        "payment",
        "upi",
        "reward",
        "win",
    ]

    for qr_text in detected_qr_data:

        lower_qr = qr_text.lower()

        for word in suspicious_qr_words:

            if word in lower_qr:
                qr_warning = True



    upi_keywords = [
    "payment successful",
    "paid to",
    "transaction id",
    "upi",
    "bank transfer",
    "credited",
    "debited",
]
    upi_detected = False

    for word in upi_keywords:
        if word in lower_text:
            upi_detected = True
    fake_score = 0
    fake_upi_reasons = []

    # Missing transaction ID
    if upi_detected and "transaction id" not in lower_text:
        fake_score += 1
        fake_upi_reasons.append(
            "Transaction ID missing"
        )

    # Suspicious wording
    if "successfully received" in lower_text:
        fake_score += 2
        fake_upi_reasons.append(
            "Suspicious payment wording"
        )

    # Scam keywords
    if len(detected_keywords) >= 2:
        fake_score += 2
        fake_upi_reasons.append(
            "Multiple scam keywords detected"
        )

    # Weird OCR patterns
    if extracted_text.count("*") > 10:
        fake_score += 1
        fake_upi_reasons.append(
            "Possible edited screenshot"
        )
    

    # Final Combined Verdict
    # Suspicious domain detection
    suspicious_domains = [
        ".click",
        ".xyz",
        ".top",
        ".loan",
        ".gq",
    ]

    domain_warning = False

    lower_text = extracted_text.lower()

    for domain in suspicious_domains:
        if domain in lower_text:
            domain_warning = True

    suspicious_url_found = any(
    item["suspicious"] for item in url_analysis
)

    

    # Final Combined Verdict

    if qr_warning and suspicious_url_found:
        verdict = "🚨 High Risk Phishing Scam"
        scam_score = max(scam_score, 95)

    elif suspicious_url_found:
        verdict = "⚠️ Suspicious Phishing URL Detected"
        scam_score = max(scam_score, 85)

    elif domain_warning:
        verdict = "⚠️ Fake / Suspicious Website Detected"
        scam_score = max(scam_score, 80)

    elif len(detected_keywords) >= 2:
        verdict = "⚠️ Multiple Scam Indicators Found"
        scam_score = max(scam_score, 70)

    elif prediction == 1:
        verdict = "⚠️ Potential Scam Detected"

    elif fake_score >= 3:
        verdict = "⚠️ Possible Fake UPI Screenshot"
        scam_score = max(scam_score, 90)

    else:
        verdict = "✅ Likely Safe"


    return {
    "extracted_text": extracted_text,
    "scam_score": scam_score,
    "verdict": verdict,
    "detected_keywords": detected_keywords,
    "qr_detected": len(detected_qr_data) > 0,
    "qr_data": detected_qr_data,
    "qr_warning": qr_warning,
    "url_analysis": url_analysis,
    "domain_warning": domain_warning,
    "upi_detected": upi_detected,
    "fake_upi_reasons": fake_upi_reasons,
    "fake_score": fake_score
}