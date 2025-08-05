import json
import re
from pathlib import Path
from models import Data, Source
from faviconExtractor import extract_favicon


def load_data() -> list[Data]:

    mock_dataSource = Path("data/mock.json")
    mock_data = mock_dataSource.read_text()

    mock_dataJSON = json.loads(mock_data)
    content_list = []

    for item in mock_dataJSON:
        validated_item = Data.model_validate(item)
        content_list.append(validated_item)
    
    return content_list

def process_content(content: str, sources: list[Source], category: str) -> str:
    def replace_single_ref(match):
        ref_id = match.group(1).strip()
        for source in sources:
            if source.id == ref_id:
                return f'<a href="{source.source}" target="_blank">{source.title}</a>'
        print(f"⚠️ Unmatched reference ID: {ref_id} in category: '{category}'")
        return match.group(0)

    processed_content = re.sub(r'<ref>([^<]+)</ref>', replace_single_ref, content)

    processed_content = processed_content.replace('\r\n', '\n')
    processed_content = processed_content.replace('\n\n', '<br><br>')
    processed_content = processed_content.replace('\n', '<br>')

    return processed_content
    
def get_all_processed_data() -> list[Data]:
    data_list = load_data()

    for data_item in data_list:
        data_item.content = process_content(data_item.content, data_item.sources, data_item.category)

        for source in data_item.sources:
            source.favicon_url = extract_favicon(source.source)

    return data_list
