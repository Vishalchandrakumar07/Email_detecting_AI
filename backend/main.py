from fastapi import FastAPI
from pydantic import BaseModel
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Sample dataset (replace with real dataset later)
emails = [
    "Win money now",
    "Claim your prize urgently",
    "Meeting at 10 AM tomorrow",
    "Project discussion update",
    "Verify your account immediately",
    "Lunch plan today?"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

labels = [1, 1, 0, 0, 1, 0]  # 1 = spam, 0 = not spam

# Train model
vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(emails)

model = MultinomialNB()
model.fit(X, labels)

class EmailRequest(BaseModel):
    text: str

@app.post("/predict")
def predict_email(req: EmailRequest):
    input_data = vectorizer.transform([req.text])
    prediction = model.predict(input_data)[0]
    probability = model.predict_proba(input_data)[0][prediction]

    return {
        "isSpam": bool(prediction),
        "confidence": round(probability * 100, 2)
    }