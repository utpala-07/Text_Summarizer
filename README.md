# Text_Summarizer
AI-powered text summarization using a fine-tuned T5 Transformer from Hugging Face.

## 1. Project Overview

The **T5 Transformer-Based Text Summarizer** is a web application that automatically generates concise summaries from lengthy text using a T5 (Text-to-Text Transfer Transformer) model.

The application uses a trained T5-small model to understand input text, identify important information, and generate shorter summaries while preserving the original meaning.

It provides a simple and interactive interface where users can enter lengthy text and receive an automatically generated summary.

The model is trained using the **SAMSum dataset**, which contains conversational dialogues along with their human-written summaries. This dataset helps the model learn how to identify important information and produce meaningful summaries from conversations.

## 2. Project Objectives

- Develop an automated text summarization system using Transformer architecture.
- Understand and implement the T5 encoder-decoder model.
- Fine-tune a pretrained T5-small model using the SAMSum dataset.
- Build a web application that connects the trained model with a user-friendly interface.
- Generate concise summaries while retaining the main ideas of the input text.

## 3. How the Application Works

The application follows a simple workflow:

1. **Text Input:** The user enters a paragraph or lengthy text into the web interface.
2. **Text Processing:** The input is sent to the FastAPI backend.
3. **Tokenization:** The trained T5 tokenizer converts the text into numerical token IDs that the model can understand.
4. **Transformer Processing:** The T5 model processes the input using its encoder-decoder architecture.
5. **Summary Generation:** The decoder generates a shorter version of the input text.
6. **Output Display:** The generated summary is returned to the frontend and displayed to the user.

## 4. Understanding the T5 Transformer Architecture

T5 stands for **Text-to-Text Transfer Transformer**. It is a Transformer-based encoder-decoder model developed by Google.

Unlike traditional models designed for a single task, T5 converts different NLP tasks into a text-to-text format. This allows it to perform tasks such as summarization, translation, question answering, and text generation.

### Encoder

The encoder processes the input text and converts it into contextual representations.

- The tokenizer converts words and subwords into token IDs.
- Token embeddings represent the input tokens as numerical vectors.
- Positional information helps the model understand token order.
- Self-attention identifies relationships between different tokens.
- The encoder produces contextual representations of the input.

### Decoder

The decoder uses the encoder's representations to generate the summary.

- It generates output tokens one at a time.
- Masked self-attention helps it consider previously generated tokens.
- Cross-attention allows it to focus on relevant information from the encoder.
- The output layer predicts the next token.
- Generation continues until the model produces an end-of-sequence token or reaches its generation limit.

### Overall Architecture

Input Text → Tokenization → Encoder → Decoder → Generated Summary

The attention mechanism allows the model to learn relationships between words and identify information relevant to the summarization task.

## 5. Dataset Used

### SAMSum Dataset

This project uses the **SAMSum dataset** for training the summarization model.

SAMSum is a conversational summarization dataset containing messenger-style dialogues and their corresponding human-written summaries.

Each dataset example consists of:

- **Dialogue:** A conversation between two or more people.
- **Summary:** A short description of the important information in that conversation.

The dataset helps the model learn to identify key information, understand conversational context, and generate concise summaries.

**Dataset:** SAMSum

**Dataset source:** https://huggingface.co/datasets/Samsung/samsum

**Research paper:** Gliwa et al., *SAMSum Corpus: A Human-annotated Dialogue Dataset for Abstractive Summarization*, 2019.

## 6. Technologies Used

| Technology | Purpose |
|---|---|
| Python | Model development and backend programming |
| T5-small | Transformer-based summarization model |
| PyTorch | Deep learning framework |
| Hugging Face Transformers | Pretrained model and fine-tuning |
| SAMSum | Training dataset |
| FastAPI | Backend API development |
| HTML | Webpage structure |
| CSS | User interface styling |
| JavaScript | Frontend interactions |

## 7. Project Structure

```text
T5-Text-Summarizer/
│
├── saved_summary_model/
│   ├── config.json
│   ├── model.safetensors
│   └── tokenizer files
│
├── app.py
├── index.html
├── style.css
├── script.js
├── requirements.txt
├── README.md
└── .gitignore
```

## 8. Installation and Execution

### Prerequisites

- Python 3.10 or later
- Git
- A compatible PyTorch installation

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to the Project Directory

```bash
cd T5-Text-Summarizer
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 4: Ensure the Trained Model Is Available

Make sure the `saved_summary_model` directory contains the trained model and tokenizer files.

### Step 5: Run the Application

```bash
python -m uvicorn app:app --reload
```

### Step 6: Open the Application

Visit the following address in your browser:

http://127.0.0.1:8000

## 9. Applications

- Summarizing lengthy text documents.
- Generating concise summaries of conversations.
- Reducing the time required to understand lengthy information.
- Supporting information processing and content analysis.
- Exploring Transformer-based natural language processing applications.

## 10. Future Enhancements

- Improve summarization quality through further model fine-tuning.
- Support longer documents and larger input sequences.
- Provide customizable summary lengths.
- Evaluate model performance using ROUGE scores.
- Deploy the application on a cloud platform.
- Extend the system to support different types of text summarization.

## 11. Conclusion

This project demonstrates the practical application of Transformer architecture in Natural Language Processing.

By fine-tuning the T5-small model using the SAMSum dataset and integrating it with a FastAPI backend and an interactive web interface, the project provides an end-to-end text summarization application.

It also provides practical experience in deep learning, transfer learning, NLP, Transformer models, and full-stack application development.

## Author

Developed as a minor project using Transformer-based Natural Language Processing techniques.
