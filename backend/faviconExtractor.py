import favicon

def extract_favicon(url: str) -> str:
    if url.startswith("https://www.police.uk"):
        return "https://i.ibb.co/7dd2w3hb/police-placeholder.png"

    try:
        icons = favicon.get(url)
        if icons:
            return icons[1].url
        if icons & url.startswith("https://www.gov.uk"):
            return icons[0].url
        else:
            return "https://i.ibb.co/Y7fZ5R9H/placeholder.png"
    except Exception as e:
        print(f"Favicon extraction failed for {url}: {e}")
        return "https://i.ibb.co/Y7fZ5R9H/placeholder.png"

