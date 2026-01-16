"""OCR service using pytesseract for extracting text from images."""

import pytesseract
from PIL import Image


def extract_text_from_image(image_path: str) -> str:
    """
    Extract text from an image using pytesseract OCR.

    Args:
        image_path: Path to the image file.

    Returns:
        Extracted text from the image.

    Raises:
        FileNotFoundError: If the image file doesn't exist.
        Exception: If OCR processing fails.
    """
    try:
        image = Image.open(image_path)

        # Convert to RGB if necessary (handles PNG with alpha channel)
        if image.mode in ('RGBA', 'P'):
            image = image.convert('RGB')

        # Configure pytesseract for better accuracy with screenshots
        custom_config = r'--oem 3 --psm 6'

        text = pytesseract.image_to_string(image, config=custom_config)

        return text.strip()

    except FileNotFoundError:
        raise FileNotFoundError(f"Image file not found: {image_path}")
    except Exception as e:
        raise Exception(f"OCR processing failed: {str(e)}")
