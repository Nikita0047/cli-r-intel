import os
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from datetime import datetime, timedelta, timezone
from jose import JWTError, jwt
import json

# --- SECURITY ---
SECRET_KEY = "demo_secret_key_for_presentation"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 120

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/token")

app = FastAPI(title="Demo Regulatory Intelligence API")

# Allow Vercel production + local dev
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For demo. Replace with ["https://your-vercel-url.vercel.app"] if desired
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ... [keep the rest of your existing DUMMY_DATA, models, auth, endpoints here] ...

# --- BOTTOM OF FILE ---
if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8002))
    uvicorn.run(app, host="0.0.0.0", port=port)


# --- DUMMY DATA GENERATOR ---
# We generate 13+ realistic updates across the 13 categories
def generate_dummy_data():
    now = datetime.now()
    return [
        {
            "RecordID": "1",
            "AuthorityName": "US FDA",
            "Headline": "New Accelerated Approval Pathway for Rare Disease Gene Therapies",
            "AISummary": "The FDA has issued final guidance establishing a streamlined review pathway for AAV-based gene therapies targeting ultra-rare pediatric diseases. Sponsors can utilize surrogate endpoints and rolling submissions.",
            "Categories": "Biotechnology, Biologics",
            "ImpactRating": "High",
            "DocumentType": "Guidance",
            "SourceUrl": "https://www.fda.gov/",
            "CreatedAt": (now - timedelta(hours=2)).isoformat(),
            "RawJSON": {"ai": {}}
        },
        {
            "RecordID": "2",
            "AuthorityName": "EMA",
            "Headline": "Updated GMP Annex 1: Contamination Control for Sterile Products",
            "AISummary": "The EMA has published a revised Annex 1 to EU GMP, enforcing stricter requirements for environmental monitoring and CCS (Contamination Control Strategy) across sterile manufacturing lines. Effective next quarter.",
            "Categories": "GMP, Pharmaceuticals",
            "ImpactRating": "High",
            "DocumentType": "Regulation",
            "SourceUrl": "https://www.ema.europa.eu/",
            "CreatedAt": (now - timedelta(hours=5)).isoformat(),
            "RawJSON": {"ai": {}}
        },
        {
            "RecordID": "3",
            "AuthorityName": "CDSCO",
            "Headline": "Revised Fees for Import License Applications under Sugam Portal",
            "AISummary": "CDSCO has notified revised administrative charges for new drug import licenses and subsequent new drug approvals. All applicants submitting after January 1 must pay the updated fees.",
            "Categories": "Pharmaceuticals, Medical Devices & IVDs",
            "ImpactRating": "Medium",
            "DocumentType": "Notice",
            "SourceUrl": "https://cdsco.gov.in/",
            "CreatedAt": (now - timedelta(days=1)).isoformat(),
            "RawJSON": {"ai": {}}
        },
        {
            "RecordID": "4",
            "AuthorityName": "UK MHRA",
            "Headline": "Safety Alert: Recall of Heart Valve Delivery System Due to Labeling Error",
            "AISummary": "MHRA has issued a Class I recall for specific lots of transcatheter heart valve delivery systems due to incorrect sizing metrics on the pouch label, which could lead to valve misplacement.",
            "Categories": "Medical Devices & IVDs, Materiovigilance",
            "ImpactRating": "High",
            "DocumentType": "Safety Alert",
            "SourceUrl": "https://www.gov.uk/government/organisations/mhra",
            "CreatedAt": (now - timedelta(days=2)).isoformat(),
            "RawJSON": {"ai": {}}
        },
        {
            "RecordID": "5",
            "AuthorityName": "US FDA",
            "Headline": "Draft Guidance: Clinical Pharmacology Considerations for Biosimilars",
            "AISummary": "FDA is seeking comments on a draft guidance outlining pharmacokinetic and pharmacodynamic study designs for biosimilar approvals, aiming to reduce unnecessary clinical trials.",
            "Categories": "Biosimilars, Clinical Trials",
            "ImpactRating": "Medium",
            "DocumentType": "Guidance",
            "SourceUrl": "https://www.fda.gov/",
            "CreatedAt": (now - timedelta(days=3)).isoformat(),
            "RawJSON": {"ai": {}}
        },
        {
            "RecordID": "6",
            "AuthorityName": "WHO Prequalification",
            "Headline": "Prequalification of New mRNA Vaccine Production Facility in India",
            "AISummary": "WHO has granted prequalification status to a major Indian manufacturer's new mRNA production line, increasing global supply capacity for seasonal and pandemic vaccines.",
            "Categories": "Vaccines, Biologics",
            "ImpactRating": "High",
            "DocumentType": "Approval",
            "SourceUrl": "https://extranet.who.int/prequal/",
            "CreatedAt": (now - timedelta(days=4)).isoformat(),
            "RawJSON": {"ai": {}}
        },
        {
            "RecordID": "7",
            "AuthorityName": "TGA",
            "Headline": "New Standards for Good Laboratory Practice (GLP) in Toxicology Studies",
            "AISummary": "The TGA has updated its GLP inspection checklist, aligning with OECD standards. Laboratories must update SOPs for digital data integrity and sample tracking.",
            "Categories": "GLP",
            "ImpactRating": "Medium",
            "DocumentType": "Regulation",
            "SourceUrl": "https://www.tga.gov.au/",
            "CreatedAt": (now - timedelta(days=5)).isoformat(),
            "RawJSON": {"ai": {}}
        },
        {
            "RecordID": "8",
            "AuthorityName": "PMDA",
            "Headline": "Pharmaceutical Safety Update: New Labeling Requirements for Oncology Drugs",
            "AISummary": "PMDA has mandated additional warnings on immunotherapies regarding severe immune-related adverse events. Sponsors must submit labeling revisions by Q2.",
            "Categories": "Pharmacovigilance, Pharmaceuticals",
            "ImpactRating": "High",
            "DocumentType": "Safety Alert",
            "SourceUrl": "https://www.pmda.go.jp/english/",
            "CreatedAt": (now - timedelta(days=6)).isoformat(),
            "RawJSON": {"ai": {}}
        },
        {
            "RecordID": "9",
            "AuthorityName": "US FDA",
            "Headline": "Committee Recommendation: New Biomarker for Alzheimer's Drug Trials",
            "AISummary": "An FDA advisory committee voted overwhelmingly in favor of accepting plasma p-tau217 as a surrogate endpoint for early-stage Alzheimer's clinical trials.",
            "Categories": "Clinical Trials, Biotechnology",
            "ImpactRating": "Medium",
            "DocumentType": "Committee Output",
            "SourceUrl": "https://www.fda.gov/",
            "CreatedAt": (now - timedelta(days=8)).isoformat(),
            "RawJSON": {"ai": {}}
        },
        {
            "RecordID": "10",
            "AuthorityName": "EMA",
            "Headline": "New Guidance on Nutraceutical Health Claims",
            "AISummary": "EMA and EFSA have jointly issued a clarification on the scientific substantiation required for novel nutraceutical claims, emphasizing human intervention studies over animal models.",
            "Categories": "Food & Nutraceuticals",
            "ImpactRating": "Low",
            "DocumentType": "Guidance",
            "SourceUrl": "https://www.ema.europa.eu/",
            "CreatedAt": (now - timedelta(days=10)).isoformat(),
            "RawJSON": {"ai": {}}
        },
        {
            "RecordID": "11",
            "AuthorityName": "UK MHRA",
            "Headline": "Veterinary Medicines: Revised Withdrawal Period Rules for Aquaculture",
            "AISummary": "MHRA (via VMD) has updated withdrawal period requirements for antibiotics used in fish farming to combat antimicrobial resistance.",
            "Categories": "Animal Health",
            "ImpactRating": "Low",
            "DocumentType": "Regulation",
            "SourceUrl": "https://www.gov.uk/",
            "CreatedAt": (now - timedelta(days=12)).isoformat(),
            "RawJSON": {"ai": {}}
        },
        {
            "RecordID": "12",
            "AuthorityName": "CDSCO",
            "Headline": "Mandatory Materiovigilance Reporting for High-Risk Implants",
            "AISummary": "CDSCO now requires manufacturers of Class C and D medical devices to submit post-market surveillance reports every 6 months, replacing the annual requirement.",
            "Categories": "Materiovigilance, Medical Devices & IVDs",
            "ImpactRating": "Medium",
            "DocumentType": "Regulation",
            "SourceUrl": "https://cdsco.gov.in/",
            "CreatedAt": (now - timedelta(days=15)).isoformat(),
            "RawJSON": {"ai": {}}
        }
    ]

DUMMY_DATA = generate_dummy_data()

# --- MODELS ---
class User(BaseModel):
    username: str
class Token(BaseModel):
    access_token: str
    token_type: str

# --- AUTH LOGIC ---
def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def get_current_user(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=401, detail="Invalid token")
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
    return User(username=username)

@app.post("/api/token", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    if form_data.username == "admin" and form_data.password == "admin123":
        token = create_access_token(data={"sub": form_data.username})
        return {"access_token": token, "token_type": "bearer"}
    raise HTTPException(status_code=401, detail="Incorrect username or password")

@app.get("/api/updates")
def get_updates(current_user: User = Depends(get_current_user)):
    # Return the dummy data
    return DUMMY_DATA 
""" @app.get("/")
def read_root():
    return {"status": "Demo API is running. Go to the React app at localhost:5173"} """
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8002) # Using 8002 to avoid conflict with your real API