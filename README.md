# Siqueira Guinchos

Site institucional simples de guincho 24h, feito em HTML, CSS e JavaScript puros.

## Abrir

Abra `index.html` no navegador. Para servir localmente:

```powershell
python -m http.server 8123 --directory guincho
```

Acesse `http://localhost:8123`.

## Personalizar

Edite o começo de `js/script.js`:

| Campo | O que muda |
| --- | --- |
| `phoneDisplay` | Telefone mostrado na página |
| `phoneIntl` | Número usado nos links (`tel:` e `wa.me`), só dígitos com DDI e DDD |
| `defaultMessage` | Mensagem padrão dos botões de WhatsApp |

Os botões com `data-wa` podem ter `data-message` próprio no HTML. Todos os links de
telefone usam `data-phone` e são preenchidos automaticamente.

Textos ficam em `index.html`. Cores em `:root` no começo de `css/styles.css`.

## Fotos

Os espaços de imagem já estão preparados. Substitua os arquivos em `assets/`
mantendo os nomes:

As fotos atuais estão em `.jpg`. Se trocar por outro formato, altere a extensão
também nos `src` de `index.html`.

| Arquivo | Onde aparece |
| --- | --- |
| `foto1.jpg` | Capa do site, 4º serviço e foto larga da galeria |
| `foto2.jpg` | 1º serviço e foto da galeria |
| `foto3.jpg` | Foto do "Como funciona", 2º serviço e foto alta da galeria |
| `foto4.jpg` | 3º serviço e foto da galeria |

Fotos horizontais funcionam melhor na capa e na galeria larga; as verticais
ficam bem no bloco "Como funciona" e na 1ª foto da galeria.

## Vídeo do topo

O topo aceita um vídeo em `assets/video1.mp4` (ou `assets/video1.webm`).
Coloque o arquivo com esse nome e ele substitui a foto automaticamente.
Enquanto não há vídeo, aparece `foto1.jpg` como capa. O vídeo está configurado
para tocar sozinho, sem som e em repetição.
