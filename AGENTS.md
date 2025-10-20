# AGENTS.md

## Contexto
Aplicação **front-end** de um painel administrativo minimalista com **login** e **CRUD de tarefas**.  
Construída em **Next.js + TypeScript + Tailwind CSS + shadcn/ui**.  
Prioridade: **simplicidade**, **coerência visual**, **acessibilidade** e **tipagem forte**.

---

## Instruções para o Agente

### Objetivo
Gerar e modificar código de forma **incremental**, **tipada** e **consistente com o design system**.  
Sempre usar soluções simples, diretas e aderentes à stack definida.

---

### Stack e Organização
- **Framework:** Next.js (App Router + TypeScript)
- **UI:** Tailwind CSS + shadcn/ui
- **Formulários:** React Hook Form + Zod
- **Estrutura esperada:**
/app → páginas e rotas
/components → componentes reutilizáveis
/lib → funções utilitárias
/styles → estilos globais (Tailwind)


---

### Regras gerais
- Não adicionar bibliotecas fora da stack informada.  
- Sempre preferir componentes do **shadcn/ui**.  
- Usar **Tailwind** apenas para layout, espaçamento e responsividade.  
- Garantir que todo código seja **autoexplicativo** e **tipado** (sem `any`).  
- Evitar abstrações desnecessárias (services, hooks, contextos complexos).  
- Nenhum estilo manual ou CSS adicional além do Tailwind.  

---

### Acessibilidade e UX
- Todos os campos devem ter `<Label>` vinculado (`htmlFor`) e mensagens de erro visíveis.  
- Elementos interativos precisam de `aria-*` apropriados.  
- Feedback de ações via toast (`sucesso` ou `erro`).  
- Manter contraste adequado e foco visível nos elementos.  

---

### Qualidade de Código
- Código deve compilar e rodar com `npm run dev` sem erros.  
- Nenhum aviso de ESLint ou TypeScript.  
- Layouts e componentes devem seguir padrões de espaçamento e tokens do shadcn.  
- Nomes de arquivos e componentes em inglês, claros e descritivos.  

---

### O que o agente deve **fazer**
✅ Gerar código compatível com a estrutura e stack definidas.  
✅ Manter consistência visual e semântica.  
✅ Utilizar validações com Zod nos formulários.  
✅ Criar componentes reutilizáveis e acessíveis.  
✅ Explicar brevemente as decisões técnicas dentro de comentários, quando útil.  

---

### O que o agente deve **evitar**
🚫 Instalar bibliotecas não listadas neste arquivo.  
🚫 Criar estilos fora do Tailwind/shadcn.  
🚫 Inserir dados sensíveis, mocks de produção ou variáveis secretas.  
🚫 Adicionar camadas complexas de abstração sem necessidade.  
🚫 Modificar configurações globais sem contexto explícito.  

---
