import re
import os

# Gallery: map external URL to local path
gallery_file = "client/src/data/galleryData.ts"
with open(gallery_file, 'r') as f:
    content = f.read()

# Replace all gallery image URLs with local paths
# Pattern: imageUrl: "https://artwork.40k.gallery/wp-content/uploads/YYYY/MM/FILENAME.jpg"
def gallery_url_replace(match):
    url = match.group(1)
    # Extract filename from URL
    filename = url.rstrip('/').split('/')[-1]
    # Remove query params
    filename = filename.split('?')[0]
    # Change extension to .webp
    base = os.path.splitext(filename)[0]
    local_path = f'/images/gallery/{base}.webp'
    # Verify file exists
    if os.path.exists(f'client/public{local_path}'):
        return f'imageUrl: "{local_path}"'
    else:
        print(f"WARNING: Gallery file not found for {url} -> {local_path}")
        return match.group(0)

content = re.sub(r'imageUrl: "(https?://[^"]+)"', gallery_url_replace, content)

with open(gallery_file, 'w') as f:
    f.write(content)
print(f"Updated {gallery_file}")

# Portrait: map external URL to local path
char_file = "client/src/data/characterLibrary.ts"
with open(char_file, 'r') as f:
    content = f.read()

# Build mapping from original URL to local filename
portrait_mapping = {
    'Lion-ElJonson-3.jpg': 'Lion-ElJonson-3.webp',
    'l-j-koh-fulgrim-portrait-1.jpg': 'Fulgrim.webp',
    'Perturabo.jpg': 'Perturabo.webp',
    'Jaghatai-Khan.jpg': 'Jaghatai-Khan.webp',
    'Primarch-Leman-Russ.jpg': 'Leman-Russ.webp',
    'Rogal-Dorn.jpg': 'Rogal-Dorn.webp',
    'Konrad-Curze.jpg': 'Konrad-Curze.webp',
    'Sanguinius.jpg': 'Sanguinius.webp',
    'Primarch-Ferrus-Manus.jpg': 'Ferrus-Manus.webp',
    'Angron.jpg': 'Angron.webp',
    'Roboute-Guilliman-2.jpg': 'Guilliman.webp',
    'Mortarion-1.jpg': 'Mortarion.webp',
    'Magnus-the-Red-1.jpg': 'Magnus.webp',
    'Horus-Lupercal.jpg': 'Horus.webp',
    'Lorgar-Aurelian.jpg': 'Lorgar.webp',
    'Primarch-Vulkan.jpg': 'Vulkan.webp',
    'Corvus-Corax.jpg': 'Corvus-Corax.webp',
    'Alpharius-and-Omegon.jpg': 'Alpharius-Omegon.webp',
    'The-Great-Wolf-Logan-Grimnar.jpg': 'Logan-Grimnar.webp',
    'Abaddon-the-Despoiler.jpg': 'Abaddon.webp',
    'Kharn-the-Betrayer.jpg': 'Kharn.webp',
    'Typhus.jpg': 'Typhus.webp',
    'diego-gisbert-llorens-ahriman-wip03.jpg': 'Ahriman.webp',
    'Commander-Dante.jpg': 'Dante.webp',
    'Marneus-Calgar.jpg': 'Calgar.webp',
    'Ghazghkull-Mag-Uruk-Thraka.jpg': 'Ghazghkull.webp',
    'Eldrad-Ulthran.jpg': 'Eldrad.webp',
    'Szarekh-The-Silent-King.jpg': 'Szarekh.webp',
    'Trazyn.jpg': 'Trazyn.webp',
    'De-Gloria-Yarrick.jpg': 'Yarrick.webp',
    'Ibram_Gaunt-0.jpg': 'Gaunt.webp',
    'Saint-Celestine.jpg': 'Celestine.webp',
    'ramiz-askerov-eizenhorn.jpg': 'Eisenhorn.webp',
    'Commander-Farsight.jpg': 'Farsight.webp',
    'Asdrubael-Vect.jpg': 'Vect.webp',
    'High-Marshal-Helbrecht.jpg': 'Helbrecht.webp',
    'Chaplain-Grimaldus.jpg': 'Grimaldus.webp',
}

def portrait_url_replace(match):
    url = match.group(1)
    # Try to match against our mapping
    for orig_name, local_name in portrait_mapping.items():
        if orig_name in url:
            local_path = f'/images/portraits/{local_name}'
            if os.path.exists(f'client/public{local_path}'):
                return f"imageUrl: '{local_path}'"
            else:
                print(f"WARNING: Portrait file not found: {local_path}")
                return match.group(0)
    print(f"WARNING: No mapping for portrait URL: {url}")
    return match.group(0)

content = re.sub(r"imageUrl: '(https?://[^']+)'", portrait_url_replace, content)

with open(char_file, 'w') as f:
    f.write(content)
print(f"Updated {char_file}")

# Verify
import subprocess
result = subprocess.run(['grep', '-c', 'https://', gallery_file], capture_output=True, text=True)
print(f"Remaining external URLs in gallery: {result.stdout.strip()}")
result = subprocess.run(['grep', '-c', 'https://', char_file], capture_output=True, text=True)
print(f"Remaining external URLs in characters: {result.stdout.strip()}")
