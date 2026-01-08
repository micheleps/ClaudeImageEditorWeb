# ⚡ Claude Image Editor Web - Início Rápido

## 🎯 3 Formas de Usar (Escolha Uma)

### 1️⃣ MAIS RÁPIDO: GitHub Pages (Grátis, 5 minutos)

```bash
# No terminal, dentro da pasta do projeto:
git init
git add .
git commit -m "Claude Image Editor"
git branch -M main

# Crie um repo no GitHub e copie a URL
git remote add origin https://github.com/SEU-USUARIO/claude-editor.git
git push -u origin main
```

**Depois:**
1. GitHub.com > Seu Repositório > Settings
2. Pages > Source: main > Save
3. Aguarde 2 minutos
4. Acesse: `https://SEU-USUARIO.github.io/claude-editor/`

### 2️⃣ MAIS SIMPLES: Abrir Direto

```bash
# Simplesmente abra index.html no navegador!
# Funciona, mas sem PWA
```

### 3️⃣ LOCALMENTE: Servidor Simples

```bash
# Python (já instalado no Mac):
cd ClaudeImageEditorWeb
python3 -m http.server 8000

# Acesse: http://localhost:8000
```

---

## 📱 Instalar no iPhone

### Via Safari:
1. ✅ Abra o site no Safari
2. ✅ Toque em "Compartilhar" (□↑)
3. ✅ "Adicionar à Tela de Início"
4. ✅ Pronto! Ícone na tela inicial

### Funciona Como App Nativo:
- ✨ Ícone próprio
- ✨ Tela cheia (sem barra do Safari)
- ✨ Interface offline
- ✨ Rápido e fluido

---

## 🔑 API Key (Obrigatório)

1. https://console.anthropic.com/
2. Login/Criar Conta
3. "API Keys" > "Create Key"
4. Copiar chave (`sk-ant-api03-...`)

**No primeiro acesso do app:**
- Cole a chave
- Salvar
- Pronto!

---

## 💡 Usar o App

### Chat Normal:
```
Você: "Olá Claude!"
Claude: "Olá! Como posso ajudar?"
```

### Editar Foto:
```
1. 📷 Clique no ícone
2. 🖼️ Escolha foto
3. ✍️ "Remova o fundo"
4. 📤 Enviar
```

---

## 🎨 Exemplos de Edição

```
✂️ "Remova a pia e lixeiras"
🏠 "Adicione uma biblioteca na parede"
🌅 "Troque por um pôr do sol"
✨ "Melhore iluminação e cores"
🗑️ "Remova as pessoas"
🌳 "Adicione plantas"
```

---

## 🆓 Custo ZERO para Hospedar

| Serviço | Custo | Limite |
|---------|-------|--------|
| GitHub Pages | $0 | Ilimitado |
| Vercel | $0 | Ilimitado |
| Netlify | $0 | 100GB/mês |

**Só paga a API da Anthropic:**
- Texto: ~$0.001/msg
- Imagem: ~$0.02/edição

---

## ✅ Vantagens vs App iOS

| Feature | Web App | iOS App |
|---------|---------|---------|
| Instalar | ✅ Sem Xcode | ❌ Precisa Xcode |
| Atualizar | ✅ Automático | ❌ Manual |
| Android | ✅ Funciona | ❌ Só iOS |
| Desktop | ✅ Funciona | ❌ Só mobile |
| Deploy | ✅ 5 minutos | ❌ 30+ minutos |

---

## 🐛 Problemas Comuns

**"API Key inválida"**
- Formato: `sk-ant-api03-` + 95 caracteres (107 total)
- Sem espaços

**"Não instala no iPhone"**
- Use Safari (não Chrome)
- Site deve estar em HTTPS
- Tente GitHub Pages

**"Imagem não envia"**
- Máximo 5MB
- JPG, PNG, WebP

---

## 🎉 Pronto para Usar!

```bash
# 1. Extraia os arquivos
# 2. Escolha uma forma de hospedar
# 3. Obtenha API Key
# 4. Acesse o app
# 5. Cole a API Key
# 6. Comece a editar!
```

---

## 📚 Arquivos Importantes

```
ClaudeImageEditorWeb/
├── index.html     ← Abra este no navegador
├── app.js         ← Lógica principal
├── styles.css     ← Design
├── manifest.json  ← Configuração PWA
└── README.md      ← Guia completo
```

---

## 🌐 Recomendação

**Para usar no iPhone:**
1. ✅ Deploy no GitHub Pages (5 min)
2. ✅ Acesse pelo Safari
3. ✅ "Adicionar à Tela Inicial"
4. ✅ Use como app nativo!

**Melhor de dois mundos:**
- 📱 Experiência de app nativo
- 🌐 Facilidade de web app
- 🆓 Sem custo de hospedagem
- 🔄 Atualizações automáticas

---

**Dúvidas?** Veja README.md para guia completo!

**Versão:** 1.0.0 | **Modelo:** Claude 3.5 Sonnet
