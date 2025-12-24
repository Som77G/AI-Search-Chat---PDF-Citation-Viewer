import pdfplumber
from typing import List, Dict
import re
import os
from vector_store import ChromaVectorStore

PDF_FOLDER = "app/pdf_store/pdf_files"

vector_store = ChromaVectorStore()  # Persistent Chroma DB

def split_into_sentences(text: str) -> List[str]:
    # Simple sentence splitter
    sentences = re.split(r'(?<=[.!?]) +', text)
    return [s.strip() for s in sentences if s.strip()]

def process_pdf(pdf_path: str, pdf_id: str):
    with pdfplumber.open(pdf_path) as pdf:
        for page_number, page in enumerate(pdf.pages, start=1):
            text = page.extract_text()
            if not text:
                continue
            sentences = split_into_sentences(text)
            print(f"Extracted {len(sentences)} sentences from page number {page_number}")

            metadatas = []
            ids = []
            for idx, sentence in enumerate(sentences):
                metadatas.append({
                    "pdf_id": pdf_id,
                    "page": page_number,
                    "sentence_index": idx,
                    "text": sentence
                })
                ids.append(f"{pdf_id}_p{page_number}_s{idx}")

            # Add sentences to vector store (Chroma handles embedding)
            vector_store.add(sentences, metadatas, ids)
            print(f"Added embedding of the text on page number {page_number} to vector db")

if __name__ == "__main__":
    print("Processing PDFs and adding to Chroma DB...")
    for file_name in os.listdir(PDF_FOLDER):
        if file_name.endswith(".pdf"):
            pdf_path = os.path.join(PDF_FOLDER, file_name)
            pdf_id = os.path.splitext(file_name)[0]
            print("Processing pdf: ", file_name)
            process_pdf(pdf_path, pdf_id)
    print("PDFs processed. Persistent Chroma DB is ready.")

