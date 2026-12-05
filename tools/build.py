"""Cria a pasta estática de publicação com os arquivos usados pelo jogo."""
import argparse
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path, help='Diretório novo para a publicação')
    output = parser.parse_args().output.resolve()
    assets = (ROOT / 'tools/runtime-assets.txt').read_text(encoding='utf-8').splitlines()
    code = [ROOT / name for name in ('index.html', 'style.css', 'script.js', 'character-actions.js')]
    modules = [path for path in (ROOT / 'game').iterdir() if path.suffix in ('.mjs', '.json')]
    files = code + modules + [ROOT / name for name in assets if name]
    missing = [path.relative_to(ROOT) for path in files if not path.is_file()]
    if missing:
        parser.error('Arquivos de execução ausentes: ' + ', '.join(map(str, missing)))
    if output.exists():
        parser.error('Escolha um diretório de saída que ainda não exista.')
    for path in files:
        destination = output / path.relative_to(ROOT)
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, destination)
    print(f'{len(files)} arquivos em {output}')


if __name__ == '__main__':
    main()
