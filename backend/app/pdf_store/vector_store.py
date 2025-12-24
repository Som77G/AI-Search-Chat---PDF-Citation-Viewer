from typing import List, Dict
import chromadb
from chromadb.utils import embedding_functions

class ChromaVectorStore:
    def __init__(self, persist_dir: str = "chroma_db"):

        #  persistent client (Docker-safe)
        self.client = chromadb.PersistentClient(
            path=persist_dir
        )

        # Embedding function
        self.embedding_function = embedding_functions.SentenceTransformerEmbeddingFunction(
            model_name="all-MiniLM-L6-v2"
        )

        # create-or-get
        self.collection = self.client.get_or_create_collection(
            name="pdf_pages",
            embedding_function=self.embedding_function
        )

    def add(self, sentences: List[str], metadatas: List[Dict], ids: List[str]):
        """
        sentences: List[str]  -> text
        metadatas: List[Dict] -> pdf_id, page, sentence_index, text
        ids: List[str]        -> unique ids
        """
        self.collection.add(
            documents=sentences,
            metadatas=metadatas,
            ids=ids
        )

    def search(self, query: str, top_k: int = 5) -> List[Dict]:
        results = self.collection.query(
            query_texts=[query],
            n_results=top_k
        )

        # Return metadata (each includes text + page info)
        return results["metadatas"][0]
