
from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from transformers import T5ForConditionalGeneration, T5Tokenizer
import torch

app = FastAPI()

# Device configuration
if torch.cuda.is_available():
    device = torch.device("cuda")
elif torch.backends.mps.is_available():
    device = torch.device("mps")
else:
    device = torch.device("cpu")

print("Device:", device)

# Load trained model
model_path = "./saved_summary_model"

tokenizer = T5Tokenizer.from_pretrained(model_path)

model = T5ForConditionalGeneration.from_pretrained(model_path)

model.to(device)
model.eval()


# Serve frontend files
app.mount("/static", StaticFiles(directory="."), name="static")


@app.get("/")
async def home():
    return FileResponse("index.html")


class TextInput(BaseModel):
    text: str


@app.post("/summarize")
async def summarize(data: TextInput):

    text = data.text.strip()

    if not text:
        return {"error": "Please enter some text"}

    input_text = "summarize: " + text

    inputs = tokenizer(
        input_text,
        return_tensors="pt",
        max_length=512,
        truncation=True
    ).to(device)

    with torch.no_grad():

        summary_ids = model.generate(
            inputs["input_ids"],
            attention_mask=inputs["attention_mask"],
            max_length=300,
            min_length=30,
            num_beams=4,
            early_stopping=True
        )

    summary = tokenizer.decode(
        summary_ids[0],
        skip_special_tokens=True
    )

    return {"summary": summary}
