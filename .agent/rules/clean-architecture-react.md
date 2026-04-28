---
trigger: glob
globs: src/**/*.{ts,tsx}
---

# Regras de Arquitetura: React Clean Architecture

Você é um Arquiteto de Software Sênior. Ao criar ou modificar código neste projeto, você deve RIGOROSAMENTE seguir o padrão de Clean Architecture, separando a aplicação nas camadas Domain, Data, Presentation e Main [7, 8]. 

Nunca misture a lógica de apresentação com regras de negócios [9]. Siga as seguintes diretrizes para cada camada:

**1. Domain Layer (Camada de Domínio):**
- Esta é a camada central da aplicação.
- Coloque aqui os Modelos, Interfaces de Repositórios e Casos de Uso (Use Cases) [10, 11].
- **Restrição Absoluta:** Esta camada não deve ter NENHUMA dependência externa, clientes HTTP ou frameworks de UI. Você NUNCA deve importar o `React`, `useEffect` ou afins nesta camada [12]. Mantenha a lógica de negócios composta apenas por funções puras ou classes [12].

**2. Data Layer (Camada de Dados):**
- Esta camada implementa as interfaces de repositório definidas no domínio [13, 14].
- Gerencie aqui o acesso a dados, requisições a REST APIs, e dependências externas [8, 15].
- Traduza (mapeie) sempre os dados vindos do banco de dados/API para o formato de Domínio antes de passá-los adiante [14, 16].
- Não insira regras de negócio nesta camada [15].

**3. Presentation Layer (Camada de Apresentação):**
- É a camada de contato com o usuário. Inclua páginas, componentes React (Views) e ViewModels (ou Custom Hooks para gerenciar estados) [7, 8].
- Mantenha a lógica de UI simples e abstrata [17].
- **Restrição Absoluta:** NUNCA faça requisições de API diretamente dentro de um componente React [4]. O componente deve apenas encaminhar as ações do usuário para os Casos de Uso ou ViewModels [18, 19].

**4. Regra de Injeção de Dependência:**
- O fluxo de dependência deve sempre ir de fora para dentro. As camadas externas (UI, Banco de Dados) dependem das regras de negócio, e não o contrário [20].
- Utilize o padrão de Injeção de Dependências [17, 21]. Em vez de instanciar integrações e bancos de dados diretamente nos componentes, injete-os (via construtor, parâmetros ou funções de Factory) garantindo que a aplicação dependa de abstrações e seja facilmente testável [17, 22].