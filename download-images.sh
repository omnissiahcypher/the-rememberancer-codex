#!/bin/bash
set -e

GALLERY_DIR="client/public/images/gallery"
PORTRAIT_DIR="client/public/images/portraits"

mkdir -p "$GALLERY_DIR" "$PORTRAIT_DIR"

download_image() {
  local url="$1"
  local dest="$2"
  local filename="$3"
  
  if [ -f "$dest/$filename" ]; then
    echo "SKIP (exists): $filename"
    return
  fi
  
  status=$(curl -sL -o "$dest/$filename" -w "%{http_code}" --max-time 15 \
    -H "User-Agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)" \
    -H "Accept: image/webp,image/apng,image/*,*/*;q=0.8" \
    "$url" 2>/dev/null)
  
  if [ "$status" = "200" ]; then
    size=$(stat -f%z "$dest/$filename" 2>/dev/null || stat -c%s "$dest/$filename" 2>/dev/null)
    if [ "$size" -gt 1000 ]; then
      echo "OK ($size bytes): $filename"
    else
      echo "FAIL (too small): $filename"
      rm -f "$dest/$filename"
    fi
  else
    echo "FAIL ($status): $filename"
    rm -f "$dest/$filename"
  fi
}

echo "=== DOWNLOADING GALLERY IMAGES ==="

# Gallery images - using filename from URL
while IFS= read -r url; do
  # Extract filename from URL, clean it
  fname=$(echo "$url" | sed 's/.*\///' | sed 's/?.*//')
  download_image "$url" "$GALLERY_DIR" "$fname"
done << 'URLS'
https://artwork.40k.gallery/wp-content/uploads/2020/03/Sanguinius.jpg
https://artwork.40k.gallery/wp-content/uploads/2020/04/Horus-Lupercal.jpg
https://artwork.40k.gallery/wp-content/uploads/2023/04/Lion-ElJonson-3.jpg
https://artwork.40k.gallery/wp-content/uploads/2021/04/Magnus-the-Red-1.jpg
https://artwork.40k.gallery/wp-content/uploads/2024/02/Roboute-Guilliman-2.jpg
https://artwork.40k.gallery/wp-content/uploads/2022/02/Mortarion-1.jpg
https://artwork.40k.gallery/wp-content/uploads/2022/11/Angron.jpg
https://artwork.40k.gallery/wp-content/uploads/2024/07/Konrad-Curze.jpg
https://artwork.40k.gallery/wp-content/uploads/2023/12/Abaddon-the-Despoiler.jpg
https://artwork.40k.gallery/wp-content/uploads/2021/02/Eldrad-Ulthran.jpg
https://artwork.40k.gallery/wp-content/uploads/2022/04/Ghazghkull-Mag-Uruk-Thraka.jpg
https://artwork.40k.gallery/wp-content/uploads/2022/10/Szarekh-The-Silent-King.jpg
https://artwork.40k.gallery/wp-content/uploads/2022/04/Typhus.jpg
https://artwork.40k.gallery/wp-content/uploads/2023/01/Saint-Celestine.jpg
https://artwork.40k.gallery/wp-content/uploads/2026/04/Death-of-Sanguinius.jpg
https://artwork.40k.gallery/wp-content/uploads/2026/02/Horus-Heresy.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/12/Death-Guard-vs-Ultramarine.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/10/Ferrus-Manus.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/10/World-Eaters.jpg
https://artwork.40k.gallery/wp-content/uploads/2026/01/Abaddon-Assault-on-Cadia.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/07/Great-Crusade.jpg
https://artwork.40k.gallery/wp-content/uploads/2026/01/Vengeful-Spirit.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/11/Hormagaunts.jpg
https://artwork.40k.gallery/wp-content/uploads/2026/01/Carnifex.jpg
https://artwork.40k.gallery/wp-content/uploads/2026/01/Tomb-World.jpg
https://artwork.40k.gallery/wp-content/uploads/2026/03/The-War-in-Heaven.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/11/Devastation-of-Baal.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/12/WAAAGH.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/12/Macragge.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/12/Imperium-Of-Man.jpg
https://artwork.40k.gallery/wp-content/uploads/2026/01/Battlefleet-Gothic.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/12/Warlord-Titan.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/07/Iron-Warriors-Palace.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/10/Corvus-Corax.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/09/Fulgrim.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/09/Farseer.jpg
https://artwork.40k.gallery/wp-content/uploads/2026/03/Inquisitor.jpg
https://artwork.40k.gallery/wp-content/uploads/2025/07/Grey-Knight.jpg
https://artwork.40k.gallery/wp-content/uploads/2026/01/Swarmlord.jpg
URLS

echo ""
echo "=== DOWNLOADING PORTRAIT IMAGES ==="

# Portrait images
download_image "https://artwork.40k.gallery/wp-content/uploads/2023/04/Lion-ElJonson-3.jpg" "$PORTRAIT_DIR" "Lion-ElJonson-3.jpg"
download_image "https://cdnb.artstation.com/p/assets/images/images/033/622/581/4k/l-j-koh-fulgrim-portrait-1.jpg?1610130271" "$PORTRAIT_DIR" "Fulgrim.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2024/04/Perturabo.jpg" "$PORTRAIT_DIR" "Perturabo.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2022/02/Jaghatai-Khan.jpg" "$PORTRAIT_DIR" "Jaghatai-Khan.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2022/06/Primarch-Leman-Russ.jpg" "$PORTRAIT_DIR" "Leman-Russ.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2024/08/Rogal-Dorn.jpg" "$PORTRAIT_DIR" "Rogal-Dorn.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2024/07/Konrad-Curze.jpg" "$PORTRAIT_DIR" "Konrad-Curze.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2020/03/Sanguinius.jpg" "$PORTRAIT_DIR" "Sanguinius.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2023/12/Primarch-Ferrus-Manus.jpg" "$PORTRAIT_DIR" "Ferrus-Manus.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2022/11/Angron.jpg" "$PORTRAIT_DIR" "Angron.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2024/02/Roboute-Guilliman-2.jpg" "$PORTRAIT_DIR" "Guilliman.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2022/02/Mortarion-1.jpg" "$PORTRAIT_DIR" "Mortarion.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2021/04/Magnus-the-Red-1.jpg" "$PORTRAIT_DIR" "Magnus.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2020/04/Horus-Lupercal.jpg" "$PORTRAIT_DIR" "Horus.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2021/04/Lorgar-Aurelian.jpg" "$PORTRAIT_DIR" "Lorgar.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2023/12/Primarch-Vulkan.jpg" "$PORTRAIT_DIR" "Vulkan.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2022/07/Corvus-Corax.jpg" "$PORTRAIT_DIR" "Corvus-Corax.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2022/09/Alpharius-and-Omegon.jpg" "$PORTRAIT_DIR" "Alpharius-Omegon.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2022/03/The-Great-Wolf-Logan-Grimnar.jpg" "$PORTRAIT_DIR" "Logan-Grimnar.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2023/12/Abaddon-the-Despoiler.jpg" "$PORTRAIT_DIR" "Abaddon.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2021/02/Kharn-the-Betrayer.jpg" "$PORTRAIT_DIR" "Kharn.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2022/04/Typhus.jpg" "$PORTRAIT_DIR" "Typhus.jpg"
download_image "https://cdnb.artstation.com/p/assets/images/images/030/465/301/large/diego-gisbert-llorens-ahriman-wip03.jpg?1600698295" "$PORTRAIT_DIR" "Ahriman.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2021/12/Commander-Dante.jpg" "$PORTRAIT_DIR" "Dante.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2025/02/Marneus-Calgar.jpg" "$PORTRAIT_DIR" "Calgar.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2022/04/Ghazghkull-Mag-Uruk-Thraka.jpg" "$PORTRAIT_DIR" "Ghazghkull.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2021/02/Eldrad-Ulthran.jpg" "$PORTRAIT_DIR" "Eldrad.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2022/10/Szarekh-The-Silent-King.jpg" "$PORTRAIT_DIR" "Szarekh.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2023/08/Trazyn.jpg" "$PORTRAIT_DIR" "Trazyn.jpg"
download_image "https://www.warhammerart.com/cdn/shop/files/De-Gloria-Yarrick.jpg?v=1741514819&width=800" "$PORTRAIT_DIR" "Yarrick.jpg"
download_image "https://static.wikia.nocookie.net/warhammer40k/images/7/7a/Ibram_Gaunt-0.jpg/revision/latest?cb=20171205193610" "$PORTRAIT_DIR" "Gaunt.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2023/01/Saint-Celestine.jpg" "$PORTRAIT_DIR" "Celestine.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2022/01/ramiz-askerov-eizenhorn.jpg" "$PORTRAIT_DIR" "Eisenhorn.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2021/12/Commander-Farsight.jpg" "$PORTRAIT_DIR" "Farsight.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2025/01/Asdrubael-Vect.jpg" "$PORTRAIT_DIR" "Vect.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2023/12/High-Marshal-Helbrecht.jpg" "$PORTRAIT_DIR" "Helbrecht.jpg"
download_image "https://artwork.40k.gallery/wp-content/uploads/2023/06/Chaplain-Grimaldus.jpg" "$PORTRAIT_DIR" "Grimaldus.jpg"

echo ""
echo "=== RESULTS ==="
echo "Gallery images: $(ls -1 $GALLERY_DIR | wc -l)"
echo "Portrait images: $(ls -1 $PORTRAIT_DIR | wc -l)"
echo "Total size: $(du -sh client/public/images/ | cut -f1)"
