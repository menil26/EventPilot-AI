from app.rag.document_loader import extract_pdf_text


file = "sample.pdf"

text = extract_pdf_text(file)

print(text[:1000])