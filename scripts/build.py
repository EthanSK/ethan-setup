#!/usr/bin/env python3
"""Build the static site with one content version for every public asset reference."""
import hashlib
from html import escape
import json
from pathlib import Path
import re
import shutil
import subprocess
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit

from modmic_guide import gear_data, source_archive

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'docs'
OUTPUT = ROOT / '.build.noindex' / 'site'
TEXT_ASSETS = {'.html', '.css', '.js', '.mjs', '.json', '.webmanifest'}
ASSET_TYPES = TEXT_ASSETS | {'.svg', '.webp', '.png', '.jpg', '.jpeg', '.glb', '.wasm', '.txt', '.xml', '.otf'}
MODULE_IMPORT = re.compile(r'((?:\bfrom\s+|\bimport\s*\(\s*)["\'])(\./[^"\'?]+\.mjs)(["\'])')

# Keep the public name consistent across the social links and the portfolio
# while retaining the account handles in their URLs. — GPT-6.3 Astra
PUBLIC_NAME = 'Ethan S-K'


def setup_links(content, projects, websites):
    """The Software sidebar, Apps, Projects and room demo use one project identity."""
    for project in projects:
        role = project.get('setupApp')
        if not role:
            continue
        repo = project['repository']
        website = websites[repo]
        icon = project['iconFile']
        if (not re.fullmatch(r'[a-z]+', role) or not re.fullmatch(r'[a-zA-Z0-9_.-]+', icon)
                or project['url'] != 'https://github.com/' + repo or not website.endswith('/')):
            raise ValueError(f'Invalid software entry: {repo}')
        token = f'__{role.upper()}_LINK__'
        if content.count(token) != 1:
            raise ValueError(f'Missing or duplicate Software shortcut: {repo}')
        name = escape(project['name'])
        link = (f'<a aria-label="{name}" href="{escape(website)}" data-setup-app="{role}" '
                f'data-id="{escape(repo.split("/")[-1])}" data-summary="{escape(project["description"])}">'
                f'<img src="{escape(website + icon)}" width="28" height="28" alt=""/>'
                f'<span>{name}</span></a>')
        content = content.replace(token, link).replace(f'__{role.upper()}_NAME__', name)
    if re.search(r'__[A-Z]+_(?:NAME|LINK)__', content):
        raise ValueError('Unresolved Software shortcut')
    return content

def build():
    compiler = ROOT / 'node_modules' / 'typescript' / 'bin' / 'tsc'
    if not compiler.exists():
        raise SystemExit('Run npm ci before building the site.')
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=OUTPUT.parent, prefix='compiled-') as temporary:
        compiled = Path(temporary)
        subprocess.run(['node', str(compiler), '--project', 'tsconfig.json', '--outDir', str(compiled)], cwd=ROOT, check=True)
        assemble_site(compiled)


def assemble_site(compiled: Path) -> None:
    websites = json.loads((SOURCE / 'project-websites.json').read_text(encoding='utf-8'))
    projects = json.loads((SOURCE / 'projects.json').read_text(encoding='utf-8'))
    command_app = next(p for p in projects if p.get('setupApp') == 'commands')

    def project_link(match):
        """Resolve static project links from the same destinations used by the directories."""
        url = match.group(1)
        parsed = urlsplit(url)
        repository = parsed.path.strip('/')
        destination = websites.get(repository, url) if parsed.hostname == 'github.com' and not parsed.query and not parsed.fragment else url
        return f'href="{destination}"'
    files = {
        path.relative_to(SOURCE): path
        for path in SOURCE.rglob('*')
        if path.is_file() and not path.is_symlink() and path.suffix.lower() in ASSET_TYPES
    }
    for module in compiled.rglob('*.mjs'):
        relative = module.relative_to(compiled)
        if relative in files:
            raise ValueError(f'Compiled module conflicts with a static asset: {relative}')
        files[relative] = module
    digest = hashlib.sha256()
    digest.update(PUBLIC_NAME.encode())
    for relative, path in sorted(files.items()):
        digest.update(relative.as_posix().encode())
        digest.update(path.read_bytes())
    helper = source_archive()
    digest.update(helper)
    version = digest.hexdigest()[:16]
    if OUTPUT.is_symlink():
        raise RuntimeError('Build output must not be a symbolic link')
    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)  # This exact directory contains only artifacts produced by this script.
    OUTPUT.mkdir(parents=True)
    for relative, path in files.items():
        target = OUTPUT / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        if path.suffix in TEXT_ASSETS:
            content = path.read_text(encoding='utf-8')
            if path.is_relative_to(compiled):
                content = MODULE_IMPORT.sub(r'\1\2?v=__SITE_VERSION__\3', content) # Use the page's version for imports that TypeScript resolves without a query string.
            content = content.replace('__SITE_VERSION__', version)
            if relative.as_posix() == 'index.html':
                content = content.replace('__PUBLIC_NAME__', escape(PUBLIC_NAME))
                content = setup_links(content, projects, websites)
            elif relative.as_posix() == 'beta.mjs':
                content = content.replace('"__PUBLIC_NAME__"', json.dumps(PUBLIC_NAME))
            elif relative.as_posix() == 'gear.json':
                content = json.dumps(gear_data(), ensure_ascii=False, indent=2) + '\n'
            elif relative.parent.name == 'hey-mac' and path.suffix == '.html':
                content = content.replace('__COMMANDS_NAME__', escape(command_app['name']))
            if path.suffix == '.html':
                content = re.sub(r'href="(https://github\.com/[^"\s]+)"', project_link, content) # Static sidebar and OBS links use the same verified destinations as dynamically created cards.
            if '__PUBLIC_NAME__' in content:
                raise ValueError(f'Unresolved public name in {relative}')
            target.write_text(content, encoding='utf-8')
        else:
            shutil.copyfile(path,target)
    # Existing Google consent pages and saved policy links still use this path.
    # Serve the same generated pages from both addresses without a second source.
    for previous in ('hey-chat', 'hey-computer'):
        shutil.copytree(OUTPUT / 'hey-mac', OUTPUT / previous)
    (OUTPUT/'modmic.zip').write_bytes(helper)
    (OUTPUT/'.nojekyll').touch()
    print(f'Built {len(files)} files in {OUTPUT}, version {version}')

if __name__ == '__main__':
    build()
