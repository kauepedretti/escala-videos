#!/usr/bin/env python3
"""Procura fotos duplicadas no banco/ do Escala do Absurdo.

Acha dois tipos:
  1. IGUAIS: o mesmo arquivo, byte por byte (mesmo com outro nome ou pasta).
  2. PARECIDAS: a mesma imagem com outro tamanho, corte leve ou formato
     (jpg x webp x png), pela "impressão digital" visual (dHash).

Uso:  python3 tools/checar_duplicatas.py [pasta]      (padrão: banco)
Sai com código 1 se achar duplicata nova; 0 se estiver tudo limpo.

Pares que são duplicata de propósito ficam em banco/.duplicatas-permitidas.txt
(uma linha por par: caminho1 | caminho2).
"""
import hashlib
import os
import sys
import unicodedata

from PIL import Image

Image.MAX_IMAGE_PIXELS = None  # o banco tem mosaicos da NASA enormes

EXT = {".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".bmp", ".tif", ".tiff"}
TAM = 16  # impressão digital de 16x16 = 256 bits
LIMITE = 12  # bits diferentes (de 256) para considerar "a mesma imagem"
# Pastas onde as imagens são parecidas de propósito (mesmo molde): só checa IGUAIS.
SO_IGUAIS = ("mascote", "yugioh-cartas", "zodiaco")


def nfc(s):
    return unicodedata.normalize("NFC", s)


def dhash(caminho):
    with Image.open(caminho) as im:
        im = im.convert("L").resize((TAM + 1, TAM), Image.LANCZOS)
        px = list(im.get_flattened_data() if hasattr(im, "get_flattened_data") else im.getdata())
    bits = 0
    for y in range(TAM):
        for x in range(TAM):
            bits = (bits << 1) | (px[y * (TAM + 1) + x] > px[y * (TAM + 1) + x + 1])
    return bits


def main():
    raiz = sys.argv[1] if len(sys.argv) > 1 else "banco"
    permitidos = set()
    lista = os.path.join(raiz, ".duplicatas-permitidas.txt")
    if os.path.exists(lista):
        for linha in open(lista, encoding="utf-8"):
            if "|" in linha and not linha.lstrip().startswith("#"):
                a, b = (nfc(p.strip()) for p in linha.split("|", 1))
                permitidos.add(frozenset((a, b)))

    arquivos = []
    for pasta, _, nomes in os.walk(raiz):
        for n in nomes:
            if os.path.splitext(n)[1].lower() in EXT:
                arquivos.append(os.path.join(pasta, n))
    arquivos.sort()

    por_hash, dh, ruins = {}, {}, []
    for f in arquivos:
        with open(f, "rb") as fh:
            por_hash.setdefault(hashlib.sha256(fh.read()).hexdigest(), []).append(f)
        if any(f"/{p}/" in f.replace(os.sep, "/") for p in SO_IGUAIS):
            continue
        try:
            dh[f] = dhash(f)
        except Exception:
            ruins.append(f)

    pares = []
    for grupo in por_hash.values():
        for i in range(len(grupo)):
            for j in range(i + 1, len(grupo)):
                pares.append(("IGUAIS", nfc(grupo[i]), nfc(grupo[j])))
    iguais = {frozenset((a, b)) for _, a, b in pares}
    itens = [(nfc(k), v) for k, v in dh.items()]
    for i in range(len(itens)):
        a, ha = itens[i]
        for j in range(i + 1, len(itens)):
            b, hb = itens[j]
            if bin(ha ^ hb).count("1") <= LIMITE and frozenset((a, b)) not in iguais:
                pares.append(("PARECIDAS", a, b))

    novos = [p for p in pares if frozenset((p[1], p[2])) not in permitidos]
    print(f"{len(arquivos)} imagens conferidas em {raiz}/")
    if ruins:
        print(f"(não deu pra abrir {len(ruins)}: {', '.join(ruins[:5])}{' ...' if len(ruins) > 5 else ''})")
    if not novos:
        print("✅ Nenhuma duplicata.")
        return 0
    print(f"⚠️ {len(novos)} par(es) duplicado(s):")
    for tipo, a, b in novos:
        print(f"- {tipo}: {a}  ==  {b}")
    return 1


if __name__ == "__main__":
    sys.exit(main())
