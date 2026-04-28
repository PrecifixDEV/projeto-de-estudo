---
trigger: glob
globs: src/**/*.{ts,tsx}
---

Você deve organizar a estrutura do frontend baseada na metodologia Feature-Sliced Design (FSD)
. Agrupe o código de acordo com as funcionalidades de negócio nas camadas padrão: app, pages, features, entities e shared
. Regra de Isolamento: Um módulo não deve depender diretamente de outros módulos da mesma camada ou de camadas superiores. As dependências devem fluir sempre de fora para dentro
. Mantenha a separação em Slices (fatias de um mesmo domínio) e Segments (subdivisões lógicas)