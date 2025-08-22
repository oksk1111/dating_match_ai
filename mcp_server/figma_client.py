import requests
import os

FIGMA_TOKEN = os.getenv('FIGMA_TOKEN', 'your-figma-token-here')
FIGMA_API_URL = "https://api.figma.com/v1"

class FigmaClient:
    def __init__(self, token=FIGMA_TOKEN):
        self.token = token
        self.headers = {"X-Figma-Token": self.token}

    def get_file(self, file_key):
        url = f"{FIGMA_API_URL}/files/{file_key}"
        resp = requests.get(url, headers=self.headers)
        resp.raise_for_status()
        return resp.json()

# Example usage:
# client = FigmaClient()
# data = client.get_file("YOUR_FIGMA_FILE_KEY")
# print(data)
