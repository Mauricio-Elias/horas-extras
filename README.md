# Dashboard de Horas Extras - Novembro 2025

Dashboard interativo de indicadores de horas extras do Consórcio Seriemas para o mês de Novembro/2025.

## 📊 Indicadores Exibidos

- **KPIs de Custo:** Horas extras 50%, 70% e 100%
- **Indicadores Principais:** Custo total, total de horas, média por colaborador, % sobre folha
- **Rankings:** Top 10 colaboradores e top 10 cargos
- **Análise por Setor:** Distribuição de horas e custos por setor

## 🚀 Como Publicar no GitHub Pages

### Opção 1: Criar Novo Repositório

1. Acesse [GitHub](https://github.com) e faça login com a conta `mauricioelias`

2. Clique em **"New repository"** (ou acesse https://github.com/new)

3. Configure o repositório:
   - **Repository name:** `horas-extras-novembro` (ou outro nome de sua preferência)
   - **Description:** "Dashboard de Horas Extras - Novembro 2025"
   - Marque como **Public**
   - **NÃO** marque "Add a README file"

4. Clique em **"Create repository"**

5. Na página do repositório criado, clique em **"uploading an existing file"**

6. Arraste e solte TODOS os arquivos desta pasta:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `dashboard_data_novembro.json`
   - `logo-seriemas.png`

7. Adicione uma mensagem de commit: "Initial commit - Dashboard Novembro 2025"

8. Clique em **"Commit changes"**

9. Vá em **Settings** → **Pages**

10. Em **"Source"**, selecione **"Deploy from a branch"**

11. Em **"Branch"**, selecione **"main"** e pasta **"/ (root)"**

12. Clique em **"Save"**

13. Aguarde alguns minutos e seu site estará disponível em:
    ```
    https://mauricioelias.github.io/horas-extras-novembro/
    ```

### Opção 2: Atualizar Repositório Existente

Se você já tem um repositório e quer adicionar o dashboard:

1. Acesse seu repositório no GitHub

2. Clique em **"Add file"** → **"Upload files"**

3. Arraste e solte todos os arquivos desta pasta

4. Adicione mensagem de commit e clique em **"Commit changes"**

5. Configure GitHub Pages (se ainda não estiver configurado):
   - Settings → Pages → Source: "main" branch

## 📁 Estrutura de Arquivos

```
dashboard_novembro_standalone/
├── index.html                      # Página principal
├── styles.css                      # Estilos CSS
├── app.js                          # JavaScript para carregar dados
├── dashboard_data_novembro.json    # Dados do dashboard
├── logo-seriemas.png               # Logo do Consórcio Seriemas
└── README.md                       # Este arquivo
```

## 🔄 Como Atualizar os Dados

Para atualizar os dados do dashboard:

1. Substitua o arquivo `dashboard_data_novembro.json` pelo novo arquivo gerado

2. Faça upload do arquivo atualizado no GitHub:
   - Acesse o repositório
   - Clique no arquivo `dashboard_data_novembro.json`
   - Clique no ícone de lápis (Edit)
   - Cole o novo conteúdo JSON
   - Clique em "Commit changes"

3. O site será atualizado automaticamente em alguns minutos

## 💡 Dicas

- **Domínio personalizado:** Você pode configurar um domínio próprio em Settings → Pages → Custom domain
- **HTTPS:** O GitHub Pages fornece HTTPS automaticamente
- **Atualizações:** Qualquer commit no repositório atualiza o site automaticamente
- **Cache:** Se não ver as mudanças imediatamente, limpe o cache do navegador (Ctrl+F5)

## 📱 Compatibilidade

O dashboard é totalmente responsivo e funciona em:
- ✅ Desktop (Chrome, Firefox, Safari, Edge)
- ✅ Tablet
- ✅ Mobile

## 🆘 Suporte

Se tiver problemas:
1. Verifique se todos os arquivos foram enviados corretamente
2. Confirme que o GitHub Pages está ativado nas configurações
3. Aguarde 2-3 minutos após o commit para o site atualizar
4. Limpe o cache do navegador

---

**Elaborado por:** Mauricio Elias  
**Data:** Novembro 2025  
**Consórcio Seriemas**
