from pathlib import Path
from PIL import Image

pasta_downloads = Path.home() / "Downloads"

# Encontra o arquivo img-natal independente da extensão (.png, .jpg, .jpeg)
arquivo_entrada = next(pasta_downloads.glob("img-natal.*"), None)

if not arquivo_entrada:
  print("Arquivo 'img-natal' não encontrado na pasta Downloads.")
else:
  img = Image.open(arquivo_entrada).convert("RGBA")
  tolerancia = 245

  novos_pixels = [
      (255, 255, 255, 0)
      if (r >= tolerancia and g >= tolerancia and b >= tolerancia)
      else (r, g, b, a)
      for (r, g, b, a) in img.getdata()
  ]
  img.putdata(novos_pixels)

  # Recorta a área transparente em excesso para não ficar pequena no Power Apps
  caixa = img.getbbox()
  if caixa:
    img = img.crop(caixa)

  arquivo_saida = pasta_downloads / "img-natal-sem-fundo.png"
  img.save(arquivo_saida, "PNG")
  print(f"Pronto! Salvo em: {arquivo_saida} ({img.width}x{img.height}px)")
