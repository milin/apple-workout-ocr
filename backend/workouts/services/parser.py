"""Parser for Apple Fitness workout screenshot OCR text."""

import re
from typing import Optional


def parse_apple_fitness_text(text: str) -> dict:
    """
    Parse OCR text from an Apple Fitness workout screenshot.

    Args:
        text: Raw OCR text extracted from the screenshot.

    Returns:
        Dictionary containing parsed workout data.
    """
    result = {
        'workout_type': None,
        'workout_date': None,
        'duration': None,
        'active_calories': None,
        'total_calories': None,
        'distance': None,
        'distance_unit': None,
        'avg_heart_rate': None,
        'avg_pace': None,
    }

    result['workout_type'] = _parse_workout_type(text)
    result['workout_date'] = _parse_date(text)
    result['duration'] = _parse_duration(text)

    calories = _parse_calories(text)
    result['active_calories'] = calories.get('active')
    result['total_calories'] = calories.get('total')

    distance = _parse_distance(text)
    result['distance'] = distance.get('value')
    result['distance_unit'] = distance.get('unit')

    result['avg_heart_rate'] = _parse_heart_rate(text)
    result['avg_pace'] = _parse_pace(text)

    return result


def _parse_workout_type(text: str) -> Optional[str]:
    """Parse workout type from text."""
    workout_types = [
        'Outdoor Run', 'Indoor Run', 'Treadmill',
        'Outdoor Walk', 'Indoor Walk',
        'Outdoor Cycle', 'Indoor Cycle', 'Cycling',
        'HIIT', 'High Intensity Interval Training',
        'Strength Training', 'Functional Strength Training',
        'Yoga', 'Pilates',
        'Swimming', 'Pool Swim', 'Open Water Swim',
        'Rowing', 'Indoor Rowing',
        'Elliptical', 'Stair Stepper',
        'Dance', 'Cooldown', 'Core Training',
        'Mixed Cardio', 'Other',
    ]

    text_lower = text.lower()
    for workout_type in workout_types:
        if workout_type.lower() in text_lower:
            return workout_type

    # Try to find workout type at the beginning of the text
    lines = text.strip().split('\n')
    for line in lines[:5]:
        line = line.strip()
        if line and len(line) < 50:
            # Check if it looks like a workout type
            if any(word in line.lower() for word in ['run', 'walk', 'cycle', 'swim', 'yoga', 'hiit', 'training']):
                return line

    return None


def _parse_date(text: str) -> Optional[str]:
    """Parse workout date from text."""
    # Pattern for dates like "Monday, Jan 15" or "Mon, January 15"
    date_patterns = [
        r'(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),?\s+([A-Za-z]+)\s+(\d{1,2})',
        r'(Mon|Tue|Wed|Thu|Fri|Sat|Sun),?\s+([A-Za-z]+)\s+(\d{1,2})',
        r'([A-Za-z]+)\s+(\d{1,2}),?\s*(\d{4})?',
        r'(\d{1,2})/(\d{1,2})/(\d{2,4})',
        r'(\d{1,2})-(\d{1,2})-(\d{2,4})',
    ]

    for pattern in date_patterns:
        match = re.search(pattern, text)
        if match:
            return match.group(0)

    return None


def _parse_duration(text: str) -> Optional[int]:
    """Parse duration in seconds from text."""
    # Pattern for duration like "30:45" or "1:30:45" or "30 MIN"
    duration_patterns = [
        (r'(\d{1,2}):(\d{2}):(\d{2})', 'hms'),  # Hours:Minutes:Seconds
        (r'(\d{1,2}):(\d{2})', 'ms'),            # Minutes:Seconds
        (r'(\d+)\s*(?:MIN|min|Min)', 'min'),     # Minutes only
        (r'(\d+)\s*(?:HR|hr|Hr)', 'hr'),         # Hours only
    ]

    for pattern, format_type in duration_patterns:
        match = re.search(pattern, text)
        if match:
            if format_type == 'hms':
                hours, minutes, seconds = map(int, match.groups())
                return hours * 3600 + minutes * 60 + seconds
            elif format_type == 'ms':
                minutes, seconds = map(int, match.groups())
                return minutes * 60 + seconds
            elif format_type == 'min':
                return int(match.group(1)) * 60
            elif format_type == 'hr':
                return int(match.group(1)) * 3600

    return None


def _parse_calories(text: str) -> dict:
    """Parse active and total calories from text."""
    result = {'active': None, 'total': None}

    # Pattern for active calories
    active_patterns = [
        r'(?:Active|ACTIVE)\s*(?:Cal|CAL|Calories)?\s*[:.]?\s*(\d+)',
        r'(\d+)\s*(?:Active|ACTIVE)\s*(?:Cal|CAL)?',
        r'(\d+)\s*(?:KCAL|kcal|Cal|CAL)\s*(?:Active)?',
    ]

    for pattern in active_patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            result['active'] = int(match.group(1))
            break

    # Pattern for total calories
    total_patterns = [
        r'(?:Total|TOTAL)\s*(?:Cal|CAL|Calories)?\s*[:.]?\s*(\d+)',
        r'(\d+)\s*(?:Total|TOTAL)\s*(?:Cal|CAL)?',
    ]

    for pattern in total_patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            result['total'] = int(match.group(1))
            break

    # If we found active but not total, look for another calorie number
    if result['active'] and not result['total']:
        all_calories = re.findall(r'(\d{2,4})\s*(?:Cal|CAL|KCAL|kcal)', text, re.IGNORECASE)
        if len(all_calories) >= 2:
            calories = [int(c) for c in all_calories]
            calories.sort()
            if result['active'] in calories:
                calories.remove(result['active'])
            if calories:
                result['total'] = max(calories)

    return result


def _parse_distance(text: str) -> dict:
    """Parse distance and unit from text."""
    result = {'value': None, 'unit': None}

    # Pattern for distance like "5.2 KM" or "3.1 MI" or "5.2KM"
    distance_patterns = [
        r'(\d+\.?\d*)\s*(KM|km|Km|MI|mi|Mi|Miles|miles|Kilometers|kilometers)',
        r'(?:Distance|DISTANCE)\s*[:.]?\s*(\d+\.?\d*)\s*(KM|km|MI|mi)?',
    ]

    for pattern in distance_patterns:
        match = re.search(pattern, text)
        if match:
            result['value'] = float(match.group(1))
            unit = match.group(2) if len(match.groups()) > 1 and match.group(2) else None
            if unit:
                unit = unit.upper()
                if unit in ['MILES', 'MI']:
                    unit = 'MI'
                elif unit in ['KILOMETERS', 'KM']:
                    unit = 'KM'
                result['unit'] = unit
            break

    return result


def _parse_heart_rate(text: str) -> Optional[int]:
    """Parse average heart rate from text."""
    hr_patterns = [
        r'(?:Avg|AVG|Average)\s*(?:HR|Heart\s*Rate)?\s*[:.]?\s*(\d+)\s*(?:BPM|bpm)?',
        r'(\d+)\s*(?:BPM|bpm)',
        r'(?:Heart\s*Rate|HR)\s*[:.]?\s*(\d+)',
    ]

    for pattern in hr_patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            hr = int(match.group(1))
            # Validate reasonable heart rate range
            if 40 <= hr <= 220:
                return hr

    return None


def _parse_pace(text: str) -> Optional[str]:
    """Parse average pace from text."""
    # Pattern for pace like "5'54"/KM" or "9:30/MI"
    pace_patterns = [
        r"(\d{1,2}['\u2019]?\d{2}[\"″]?)\s*/\s*(KM|km|MI|mi)",
        r'(\d{1,2}:\d{2})\s*/\s*(KM|km|MI|mi)',
        r"(?:Pace|PACE|Avg\s*Pace)\s*[:.]?\s*(\d{1,2}['\u2019:]?\d{2}[\"″]?)\s*/?\s*(KM|km|MI|mi)?",
    ]

    for pattern in pace_patterns:
        match = re.search(pattern, text)
        if match:
            pace = match.group(1)
            unit = match.group(2) if len(match.groups()) > 1 and match.group(2) else None
            if unit:
                unit = unit.upper()
                return f"{pace}/{unit}"
            return pace

    return None
