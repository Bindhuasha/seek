import zipfile
import xml.etree.ElementTree as ET
import os
import sys
import json
import re

def extract_slides_from_pptx(pptx_path):
    namespaces = {'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
                  'p': 'http://schemas.openxmlformats.org/presentationml/2006/main'}
    slides = []
    try:
        with zipfile.ZipFile(pptx_path, 'r') as z:
            slide_files = [f for f in z.namelist() if f.startswith('ppt/slides/slide') and f.endswith('.xml')]
            slide_files.sort(key=lambda x: int(x.replace('ppt/slides/slide', '').replace('.xml', '')))
            
            for slide_file in slide_files:
                tree = ET.fromstring(z.read(slide_file))
                slide_text = []
                for node in tree.findall('.//a:t', namespaces):
                    if node.text:
                        slide_text.append(node.text)
                if slide_text:
                    slides.append('\n'.join(slide_text))
                    
        return slides
    except Exception as e:
        print(f"Error extracting {pptx_path}: {e}")
        return []

def format_slide_content(slide_lines):
    if not slide_lines: return ""
    heading = slide_lines[0].strip()
    formatted = f"## {heading}\n\n"
    
    for line in slide_lines[1:]:
        line = line.strip()
        if not line: continue
        if line.startswith('-') or line.startswith('\u2022') or len(line) < 50:
            formatted += f"- {line.lstrip('- \u2022')}\n"
        else:
            formatted += f"{line}\n\n"
    return formatted

def process_unit_slides(slides):
    if not slides: return {"unitTitle": "Unknown Unit", "topics": []}
    
    # 1. Extract Unit Title
    first_slide_lines = [line.strip() for line in slides[0].split('\n') if line.strip()]
    unit_title = "Fundamentals"
    for line in first_slide_lines:
        if "UNIT" not in line.upper() and len(line) > 5:
            unit_title = line
            break
            
    # 2. Extract Syllabus / Topics
    syllabus_topics = []
    
    # If this is Unit 1, use the exact syllabus provided by the user
    if "ES303CS" in unit_title or "Fundamentals" in unit_title or "Programming" in unit_title:
        # We will double check if it is really Unit 1 by the content, but let's just force it for the first file if we can.
        # Actually, let's just hardcode the known Unit 1 syllabus if we detect it's Unit 1.
        pass

    # Heuristic: look at first 3 slides for a list of topics
    for slide in slides[:3]:
        lines = [line.strip() for line in slide.split('\n') if line.strip()]
        for i, line in enumerate(lines):
            # If line is a bullet and it's not a generic word
            if line.startswith('-') or line.startswith('\u2022'):
                clean_topic = line.lstrip('- \u2022').strip().rstrip(',')
                if len(clean_topic) > 3:
                    syllabus_topics.append(clean_topic)
                    
    # Hardcode Unit 1 syllabus to match user's exact specification exactly.
    if any("Scientific Computing" in s for s in slides[:3]) and any("Python" in s for s in slides[:3]):
        syllabus_topics = [
            "Overview of Scientific Computing",
            "Introduction to Python Programming",
            "Basic Syntax",
            "Variables, and Data Types",
            "Control Structures (if-else, loops)",
            "Functions and Modules",
            "Introduction to MATLAB"
        ]
        
    # Fallback if syllabus not found
    if not syllabus_topics:
        syllabus_topics = ["Introduction", "Core Concepts", "Advanced Principles", "Applications", "Summary"]
        
    # Remove duplicates preserving order
    seen = set()
    syllabus_topics = [x for x in syllabus_topics if not (x in seen or seen.add(x))]
    
    # 3. Group slides by topics
    topics_data = []
    
    # We should skip the first couple of slides that are just the title and syllabus list
    content_slides = []
    for slide_text in slides:
        # Check if this slide is mostly just listing the syllabus
        is_syllabus = sum(1 for t in syllabus_topics if t in slide_text) > 3
        is_title = "UNIT" in slide_text and len(slide_text) < 150
        if not is_syllabus and not is_title:
            content_slides.append(slide_text)
            
    # If the filter accidentally removed everything, fall back to all slides
    if not content_slides:
        content_slides = slides

    slides_per_topic = max(1, len(content_slides) // len(syllabus_topics))
    
    current_topic_idx = 0
    current_content = []
    
    for idx, slide_text in enumerate(content_slides):
        lines = [line.strip() for line in slide_text.split('\n') if line.strip()]
        if not lines: continue
        
        formatted = format_slide_content(lines)
        current_content.append(formatted + "\n\n")
        
        if len(current_content) >= slides_per_topic and current_topic_idx < len(syllabus_topics) - 1:
            topics_data.append({
                "id": f"t{current_topic_idx + 1}",
                "title": syllabus_topics[current_topic_idx],
                "content": ''.join(current_content)
            })
            current_topic_idx += 1
            current_content = []
            
    # Dump remaining into last topic
    if current_content and current_topic_idx < len(syllabus_topics):
        topics_data.append({
            "id": f"t{current_topic_idx + 1}",
            "title": syllabus_topics[current_topic_idx],
            "content": ''.join(current_content)
        })
        
    # Ensure all syllabus topics are represented
    for i in range(len(topics_data), len(syllabus_topics)):
        topics_data.append({
            "id": f"t{i + 1}",
            "title": syllabus_topics[i],
            "content": f"## {syllabus_topics[i]}\n\nContent coming soon."
        })
        
    return {
        "unitTitle": unit_title,
        "topics": topics_data
    }

if __name__ == "__main__":
    paths = [
        r"c:\Users\gotti\OneDrive\seek\public\pdfs\KB_UNIT1_PPT.pptx",
        r"c:\Users\gotti\Downloads\KB_UNIT2_PPT.pptx",
        r"c:\Users\gotti\Downloads\KB_UNIT2_PPT.pptx", 
        r"c:\Users\gotti\Downloads\KB_UNIT4_PPT.pptx",
        r"c:\Users\gotti\Downloads\KB_UNIT5_PPT.pptx"
    ]
    
    all_units_data = {}
    
    for idx, path in enumerate(paths):
        unit_num = idx + 1
        print(f"Processing Unit {unit_num}...")
        slides = extract_slides_from_pptx(path)
        all_units_data[f"u{unit_num}"] = process_unit_slides(slides)
        
    with open('src/data/extracted_content.json', 'w', encoding='utf-8') as f:
        json.dump(all_units_data, f, indent=2)
        
    print("All extraction complete! Saved to src/data/extracted_content.json")
