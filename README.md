# 🌐 Claude Image Editor - Web App

Progressive Web App (PWA) para edição fotorrealística de imagens usando Claude 3.5 Sonnet da Anthropic.

## ✨ Funcionalidades

- ✅ Chat conversacional com Claude 3.5 Sonnet
- ✅ Upload e edição fotorrealística de imagens
- ✅ Interface responsiva e otimizada para mobile
- ✅ PWA instalável no iPhone e Android
- ✅ Funciona offline (interface)
- ✅ API Key armazenada localmente com segurança
- ✅ Design moderno e elegante
- ✅ Sem necessidade de servidor backend

## 🚀 Como Usar

### Opção 1: Hospedagem Online (Recomendado)

#### Deploy no GitHub Pages (GRATUITO)

1. **Crie um repositório no GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/claude-editor.git
   git push -u origin main
   ```

2. **Ative GitHub Pages**
   - Vá em Settings > Pages
   - Source: Deploy from a branch
   - Branch: main / (root)
   - Clique em Save

3. **Acesse seu app**
   - URL: `https://SEU-USUARIO.github.io/claude-editor/`

#### Deploy no Vercel (GRATUITO)

1. Instale Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Siga as instruções e seu app estará no ar!

#### Deploy no Netlify (GRATUITO)

1. Arraste a pasta do projeto para https://app.netlify.com/drop
2. Pronto! Seu app estará online instantaneamente

### Opção 2: Servidor Local

```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server -p 8000

# PHP
php -S localhost:8000
```

Acesse: `http://localhost:8000`

### Opção 3: Abrir Direto no Navegador

Simplesmente abra o arquivo `index.html` no navegador. 

⚠️ **Nota**: Algumas funcionalidades (como PWA) requerem HTTPS.

## 📱 Instalar como App no iPhone

1. Abra o site no Safari
2. Toque no botão de compartilhar (□↑)
3. Role para baixo e toque em "Adicionar à Tela de Início"
4. Toque em "Adicionar"

Pronto! O app aparecerá na sua tela inicial como um app nativo.

## 🔑 Obter API Key

1. Acesse: https://console.anthropic.com/
2. Faça login ou crie uma conta
3. Vá para "API Keys"
4. Clique em "Create Key"
5. Copie a chave gerada

## 💡 Exemplos de Uso

### Edição de Fotos

```
1. 📷 Clique no ícone de foto
2. 🖼️ Selecione uma imagem
3. ✍️ Digite: "Remova a pia e adicione uma biblioteca"
4. ✅ Envie e aguarde!
```

### Comandos de Exemplo

- "Remova o fundo desta foto"
- "Troque o céu por um pôr do sol"
- "Adicione flores no jardim"
- "Melhore a iluminação e cores"
- "Remova as pessoas da imagem"

## 🛠️ Estrutura do Projeto

```
claude-editor-web/
├── index.html          # HTML principal
├── styles.css          # Estilos CSS
├── app.js              # Lógica JavaScript
├── manifest.json       # Configuração PWA
├── sw.js               # Service Worker
├── icon-192.png        # Ícone 192x192
├── icon-512.png        # Ícone 512x512
└── README.md           # Este arquivo
```

## 🎨 Tecnologias

- **HTML5** - Estrutura
- **CSS3** - Design responsivo e animações
- **JavaScript (Vanilla)** - Lógica da aplicação
- **PWA** - Instalação e cache offline
- **Claude API** - IA para chat e edição de imagens

## 🔒 Segurança

- ✅ API Key armazenada apenas no localStorage do navegador
- ✅ Comunicação HTTPS com API da Anthropic
- ✅ Nenhum dado enviado para servidores terceiros
- ✅ Código-fonte aberto e auditável
- ✅ Sem rastreamento ou analytics

## 💰 Custos

**Hospedagem**: GRATUITA
- GitHub Pages: Ilimitado
- Vercel: Ilimitado
- Netlify: 100GB/mês grátis

**API da Anthropic**:
- Texto: ~$0.001 por mensagem
- Imagem: ~$0.015-0.05 por edição

Veja preços completos em: https://www.anthropic.com/pricing

## 📊 Compatibilidade

| Navegador | Desktop | Mobile | PWA |
|-----------|---------|--------|-----|
| Chrome    | ✅      | ✅     | ✅  |
| Safari    | ✅      | ✅     | ✅  |
| Firefox   | ✅      | ✅     | ✅  |
| Edge      | ✅      | ✅     | ✅  |

## 🐛 Solução de Problemas

### API Key Inválida
- Verifique o formato: `sk-ant-api03-...` (107 caracteres)
- Sem espaços extras
- Chave ativa no console da Anthropic

### Imagem Não Carrega
- Tamanho máximo: 5MB
- Formatos: JPG, PNG, WebP
- Verifique conexão com internet

### App Não Instala (iOS)
- Use Safari (não Chrome)
- Site deve estar em HTTPS
- Tente limpar cache do Safari

### Erro ao Enviar Mensagem
- Verifique internet
- Confirme que a API Key é válida
- Verifique saldo de créditos na Anthropic

## 🚧 Limitações

- ⚠️ Requer internet para API (interface funciona offline)
- ⚠️ Imagens até 5MB
- ⚠️ Histórico não persiste (limpa ao recarregar)
- ⚠️ API Key visível no localStorage

## 🔄 Atualizações Futuras

- [ ] Salvar histórico de conversas
- [ ] Galeria de imagens editadas
- [ ] Compartilhamento de resultados
- [ ] Templates de edição
- [ ] Suporte a múltiplas imagens
- [ ] Modo escuro/claro
- [ ] Exportar conversas

## 📝 Licença

MIT License - Livre para uso pessoal e comercial

## 🆘 Suporte

**API/Conta Anthropic:**
- Docs: https://docs.anthropic.com/
- Console: https://console.anthropic.com/
- Email: support@anthropic.com

**Issues do App:**
- Abra uma issue no GitHub
- Envie email para suporte

---

**Versão**: 1.0.0  
**Modelo**: Claude 3.5 Sonnet  
**Última Atualização**: Janeiro 2025

Feito com ❤️ usando Claude
