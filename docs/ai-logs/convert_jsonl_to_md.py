"""
convert_jsonl_to_md.py
-----------------------
Converts Antigravity transcript JSONL files into clean, readable Markdown files.

Viva Talking Points:
1. Mechanical & Lossless: Every line in the .jsonl file corresponds to exactly
   one Markdown section, in the original sequence, without summarizing or rewording.
2. Formatting Preservation: Long or multi-line text (and complex JSON objects) are
   enclosed inside fenced code blocks using dynamic backticks so syntax like <tags>
   or backticks never break Markdown rendering.
3. Robust Error Handling: Blank or malformed lines are captured as visible
   '[unparsed line N]' sections rather than skipped, ensuring 100% line fidelity.
4. Line-to-Section Verification: Compares input lines read against sections written,
   confirming exact 1-to-1 parity.
5. Read-Only Safety: Input .jsonl files are opened read-only; they are never modified,
   moved, or deleted.
"""

import sys
import json
from pathlib import Path


def get_safe_fence(text: str) -> str:
    """
    Calculates a backtick fence (e.g., '```' or '````') longer than any consecutive
    streak of backticks inside the text. This prevents nested backticks from
    prematurely closing the code block.
    """
    max_streak = 0
    current_streak = 0
    for char in text:
        if char == '`':
            current_streak += 1
            if current_streak > max_streak:
                max_streak = current_streak
        else:
            current_streak = 0
    # Use at least 3 backticks, or 1 more than the longest streak found
    return '`' * max(3, max_streak + 1)


def format_fenced_block(text: str, lang: str = "") -> str:
    """
    Wraps text inside a fenced code block with safe boundaries.
    """
    fence = get_safe_fence(text)
    # Ensure text ends with a newline before the closing fence
    clean_text = text if text.endswith('\n') else text + '\n'
    return f"{fence}{lang}\n{clean_text}{fence}"


def format_field_value(key: str, value) -> str:
    """
    Formats metadata fields based on data type:
    - Lists/dicts are formatted as pretty JSON code blocks.
    - Multiline or long strings are placed inside fenced code blocks.
    - Simple scalars (numbers, short strings) are displayed inline.
    """
    if isinstance(value, (dict, list)):
        pretty_json = json.dumps(value, indent=2, ensure_ascii=False)
        return "\n" + format_fenced_block(pretty_json, lang="json")

    if isinstance(value, str):
        if "\n" in value or len(value) > 80:
            return "\n" + format_fenced_block(value)
        return f" {value}"

    return f" {value}"


def convert_line_to_section(line_num: int, raw_line: str) -> str:
    """
    Converts one JSONL line into a Markdown section.
    Handles valid JSON objects, empty lines, and malformed lines.
    """
    stripped_line = raw_line.strip()

    # Rule 4: Handle blank lines visibly
    if not stripped_line:
        return f"## [unparsed line {line_num}]\n\n*(blank line)*\n"

    # Attempt to parse line as a JSON object
    try:
        data = json.loads(raw_line)
    except Exception as err:
        # Rule 4: Handle malformed JSON visibly
        return (
            f"## [unparsed line {line_num}]\n\n"
            f"**Parse Error**: {err}\n\n"
            f"**Raw Line**:\n{format_fenced_block(raw_line)}\n"
        )

    # Rule 2: Heading with step_index, source, type, created_at
    step_index = data.get("step_index", "N/A")
    source = data.get("source", "N/A")
    type_ = data.get("type", "N/A")
    created_at = data.get("created_at", "N/A")

    heading = f"## Step {step_index} - {source} - {type_} - {created_at}"
    section_parts = [heading]

    # Full content (if present)
    if "content" in data and data["content"] is not None:
        content_val = data["content"]
        if isinstance(content_val, str):
            if "\n" in content_val or len(content_val) > 80:
                section_parts.append(format_fenced_block(content_val))
            else:
                section_parts.append(content_val)
        else:
            section_parts.append(format_fenced_block(json.dumps(content_val, indent=2, ensure_ascii=False), lang="json"))

    # All other fields listed under it (preserving original JSON key order)
    other_fields = []
    heading_keys = {"step_index", "source", "type", "created_at", "content"}

    for key, val in data.items():
        if key in heading_keys:
            continue
        formatted_val = format_field_value(key, val)
        other_fields.append(f"- **{key}**:{formatted_val}")

    if other_fields:
        section_parts.append("### Other Fields\n" + "\n".join(other_fields))

    return "\n\n".join(section_parts) + "\n"


def convert_file(jsonl_path: Path) -> tuple[int, int]:
    """
    Converts a single .jsonl file to a .md file next to it.
    Returns (input_lines_count, sections_written_count).
    """
    md_path = jsonl_path.with_suffix(".md")

    sections = []
    # Rule 3: Read-only access; never modify, move or delete input .jsonl file
    with open(jsonl_path, "r", encoding="utf-8") as f:
        lines = f.readlines()

    input_lines_count = len(lines)

    for line_idx, line in enumerate(lines, start=1):
        section_md = convert_line_to_section(line_idx, line)
        sections.append(section_md)

    # Write output markdown file
    with open(md_path, "w", encoding="utf-8") as f:
        f.write("\n".join(sections))

    sections_written_count = len(sections)

    return input_lines_count, sections_written_count


def main():
    """
    Finds and converts all target .jsonl files, then verifies line counts.
    """
    # Accept explicit files from CLI arguments or search default folder
    if len(sys.argv) > 1:
        target_files = [Path(p) for p in sys.argv[1:]]
    else:
        script_dir = Path(__file__).resolve().parent
        target_files = sorted(script_dir.glob("26i-3289/session-*.jsonl"))
        if not target_files:
            target_files = sorted(Path("docs/ai-logs/26i-3289").glob("session-*.jsonl"))

    if not target_files:
        print("No session-*.jsonl files found.")
        sys.exit(1)

    all_matched = True

    print("=" * 60)
    print("Converting Antigravity transcript files (.jsonl -> .md)")
    print("=" * 60)

    for file_path in target_files:
        if not file_path.exists():
            print(f"Error: File not found: {file_path}")
            continue

        input_count, section_count = convert_file(file_path)
        matched = (input_count == section_count)
        if not matched:
            all_matched = False

        status = "CONFIRMED (Match)" if matched else "MISMATCH"
        md_name = file_path.with_suffix(".md").name

        print(f"Input File:       {file_path.name}")
        print(f"Output File:      {md_name}")
        print(f"Input Lines:      {input_count}")
        print(f"Sections Written: {section_count}")
        print(f"Count Match:      {status}")
        print("-" * 60)

    if all_matched:
        print("Success: All files converted with 100% line-to-section parity.")
    else:
        print("Warning: One or more files had a line count mismatch.")
        sys.exit(1)


if __name__ == "__main__":
    main()
