# 🚀 DEPLOY GUIDE - Vercel + Cloudflare

## 📦 PASSO 1: SETUP LOCAL

```bash
cd /Users/lucasdalprabrascher/Developer/Site/SiteDalPra0Portifolio

# Instalar dependências
npm install

# Testar localmente
npm run dev
```

Abrir: http://localhost:3000

---

## 🐙 PASSO 2: PUSH PARA GITHUB

```bash
git add .
git commit -m "feat: initial website setup"
git push origin main
```

---

## ☁️ PASSO 3: DEPLOY NA VERCEL

### 3.1 Criar Conta/Login
1. Ir em: https://vercel.com
2. Login com GitHub

### 3.2 Importar Projeto
1. Click "Add New..." → "Project"
2. Selecionar repositório: `SiteDalPra0Portifolio`
3. Click "Import"

### 3.3 Configurar Build
```
Framework Preset: Next.js
Build Command: npm run build
Output Directory: out
Install Command: npm install
```

### 3.4 Deploy
1. Click "Deploy"
2. Aguardar (~2 minutos)
3. Site estará em: https://site-dal-pra0-portifolio.vercel.app

---

## 🌐 PASSO 4: CONFIGURAR DOMÍNIO (dalpra0.tech)

### 4.1 Na Vercel
1. Projeto → Settings → Domains
2. Adicionar: `dalpra0.tech`
3. Adicionar: `www.dalpra0.tech`
4. Vercel vai mostrar instruções DNS

### 4.2 Na Cloudflare
1. Login: https://dash.cloudflare.com
2. Selecionar: `dalpra0.tech`
3. DNS → Gerenciar registros

### 4.3 Adicionar Registros DNS

**Registro 1 - Root Domain:**
```
Type: A
Name: @
Content: 76.76.21.21
Proxy: ON (laranja)
TTL: Auto
```

**Registro 2 - WWW:**
```
Type: CNAME
Name: www
Content: cname.vercel-dns.com
Proxy: ON (laranja)
TTL: Auto
```

### 4.4 Verificar
1. Voltar para Vercel
2. Aguardar verificação (pode demorar 1-48 horas)
3. Quando verificado: ✅ Valid Configuration

---

## 🔒 PASSO 5: SSL (HTTPS)

Automático! Vercel + Cloudflare configuram SSL automaticamente.

Aguardar ~10 minutos e testar:
- https://dalpra0.tech ✅
- https://www.dalpra0.tech ✅

---

## ✅ VERIFICAÇÃO FINAL

Testar URLs:
- [ ] https://dalpra0.tech → Landing page
- [ ] https://dalpra0.tech/privacy → Privacy Policy
- [ ] https://dalpra0.tech/support → Support

---

## 📝 PARA APP STORE CONNECT

**Privacy Policy URL:**
```
https://dalpra0.tech/privacy
```

**Marketing URL:**
```
https://dalpra0.tech
```

**Support URL:**
```
https://dalpra0.tech/support
```

---

## 🔄 PRÓXIMOS DEPLOYS

Futuro é automático!

```bash
# Fazer mudanças
git add .
git commit -m "update: nova feature"
git push

# Vercel detecta e faz deploy automático
```

---

## ⚡ TROUBLESHOOTING

### Site não carrega
- Verificar DNS propagation: https://dnschecker.org
- Aguardar até 48h para propagação completa

### SSL não funciona
- Cloudflare: SSL/TLS → Full (strict)
- Aguardar 10-30 minutos

### Deploy falhou
- Verificar logs na Vercel
- Verificar `npm run build` localmente

---

## 🎯 DONE!

Site estará em:
- **Production:** https://dalpra0.tech
- **Vercel Preview:** https://site-dal-pra0-portifolio.vercel.app

**Privacy Policy para App Store:** https://dalpra0.tech/privacy ✅
