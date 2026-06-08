import zipfile
import xml.etree.ElementTree as ET
import os
import sys

def extract_text_from_pptx(pptx_path):
    namespaces = {'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
                  'p': 'http://schemas.openxmlformats.org/presentationml/2006/main'}
    
    try:
        with zipfile.ZipFile(pptx_path, 'r') as z:
            # Find all slide files
            slide_files = [f for f in z.namelist() if f.startswith('ppt/slides/slide') and f.endswith('.xml')]
            
            # Sort them properly (slide1.xml, slide2.xml, etc.)
            slide_files.sort(key=lambda x: int(x.replace('ppt/slides/slide', '').replace('.xml', '')))
            
            text_runs = []
            
            for slide_file in slide_files:
                tree = ET.fromstring(z.read(slide_file))
                # Find all text nodes (<a:t>)
                for node in tree.findall('.//a:t', namespaces):
                    if node.text:
                        text_runs.append(node.text)
                
                text_runs.append('\n---\n') # Slide separator
                
            return '\n'.join(text_runs)
            
    except Exception as e:
        return f"Error extracting text: {e}"

if __name__ == "__main__":
    pptx_path = sys.argv[1]
    out_path = sys.argv[2]
    
    text = extract_text_from_pptx(pptx_path)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(text)
    print("Done")
