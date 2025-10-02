# 📷 PhotoViewer Lite v1.1.2

**Visualizador de imagens moderno, rápido e elegante desenvolvido com Electron e Tailwind CSS.**

Um aplicativo desktop minimalista e funcional para visualização de imagens, com uma interface moderna, suporte a drag-and-drop e navegação fluida.

[![Electron](https://img.shields.io/badge/Electron-37.4.0-47848f.svg)](https://electronjs.org/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20Linux-lightgrey.svg)](#-builds-multiplataforma)
[![Version](https://img.shields.io/badge/Version-1.1.2-green.svg)](package.json)

---

## 📸 Screenshots

> **Nota**: As imagens abaixo precisam ser atualizadas para refletir a nova interface.

### Nova Interface Principal

_(coloque aqui um screenshot da nova interface principal)_

### Janela de Pré-visualização

_(coloque aqui um screenshot da janela de pré-visualização)_

---

## 🌟 Destaques do Projeto

- ✨ **Interface Moderna**: Design elegante com tema escuro, construído com Tailwind CSS.
- 🖱️ **Drag & Drop**: Arraste e solte imagens diretamente na janela para visualização instantânea.
- 🖼️ **Visualizador Avançado**: Janela de pré-visualização flutuante com zoom, rotação e movimentação.
- ⌨️ **Navegação Rápida**: Use as setas do teclado para navegar entre imagens na mesma pasta.
- 🔔 **Notificações Nativas**: Feedback do sistema para ações como carregamento de imagem.
- 🏷️ **Integração com Sistema**: Bandeja do sistema e atalhos globais
- 🌐 **Multiplataforma**: Builds para Windows e Linux

---

## 🚀 Funcionalidades Principais

### 🖼️ Visualização de Imagens

- **Abertura de Arquivos**: Abra imagens através do botão "Abrir Imagem" ou arrastando o arquivo.
- **Navegação de Pasta**: Navegue por todas as imagens da pasta usando as setas `←` e `→`.
- **Informações da Imagem**: Visualize nome, tamanho e dimensões na barra lateral.
- **Janela de Pré-visualização**: Abra uma janela flutuante com `Ctrl+Shift+P` para uma análise detalhada da imagem, com controles de zoom, rotação e pan.
- **Fechar Imagem**: Volte à tela inicial clicando em "Fechar Imagem".

### 🎨 Interface e Experiência

- **Barra de Título Customizada**: Controles personalizados (minimizar, maximizar, fechar)
- **Atalhos Globais**:
  - `Ctrl+Alt+←/→`: Ajusta a janela para a metade esquerda/direita da tela.
  - `Ctrl+Alt+↑`: Maximiza a janela.
  - `Ctrl+Alt+↓`: Restaura o tamanho e posição padrão da janela.
  - `Ctrl+Shift+P`: Abre ou fecha a janela de pré-visualização.
- **Sistema de Bandeja**: Minimização para área de notificação
- **Persistência de Estado**: Lembra posição e tamanho da janela

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia            | Versão | Propósito                                  |
| --------------------- | ------ | ------------------------------------------ |
| **Electron**          | 37.4.0 | Framework principal para aplicação desktop |
| **Node.js**           | Latest | Runtime JavaScript para backend            |
| **HTML5/CSS3**        | -      | Interface moderna e responsiva             |
| **Tailwind CSS**      | 3.x    | Framework CSS para design rápido da UI     |
| **JavaScript ES6+**   | -      | Lógica da aplicação e interações           |
| **electron-packager** | 17.1.2 | Empacotamento multiplataforma              |
| **electron-reload**   | 2.0.0  | Hot reload durante desenvolvimento         |

---

## 📁 Estrutura do Projeto

```
ImageViewerElectron/
├── 📁 assets/
│   └── 📁 icons/           # Ícones personalizados (16x16, 32x32, 64x64)
├── 📁 dist/               # Builds compiladas
│   ├── 📁 PhotoViewer-Lite-win32-x64/    # Build Windows
│   └── 📁 PhotoViewer-Lite-linux-x64/    # Build Linux
├── 📁 references/         # Documentação e links de estudo
├── 🔧 main.js            # Processo principal do Electron
├── 🎨 renderer.js        # Lógica da interface (processo renderer)
├── 🔒 preload.js         # Ponte de segurança entre main e renderer
├── 🔔 notifications.js   # Sistema de notificações elegante
├── 🖼️ index.html         # Interface principal
├── ⚡ power-management.html # Interface de gerenciamento de energia
├── 🎨 styles.css         # Estilos da aplicação
├── 🪟 build.bat          # Script de build para Windows
├── 🐧 build-linux.sh     # Script de build para Linux
├── 📦 package.json       # Configurações e dependências
└── 📚 README.md          # Esta documentação
```

---

## 🚀 Instalação e Uso

### Pré-requisitos

- **Node.js** 16+ ([Download](https://nodejs.org/))
- **npm** (incluído com Node.js)
- **Git** ([Download](https://git-scm.com/))

### 1. Clone o Repositório

```bash
git clone https://github.com/jamersonnascimento/ImageViewerElectron.git
cd ImageViewerElectron
```

### 2. Instale as Dependências

```bash
npm install
```

### 3. Execute em Modo Desenvolvimento

```bash
npm start
```

---

## 🏗️ Builds Multiplataforma

### Windows

```bash
# Método 1: Script automatizado
.\build-windows.bat

# Método 2: Comando direto
npm run package
```

**Executável gerado**: `dist\PhotoViewer-Lite-win32-x64\PhotoViewer-Lite.exe`

### Linux

```bash
# Método 1: Script automatizado
chmod +x build-linux.sh
./build-linux.sh

# Método 2: Comando direto
npm run package:linux
```

**Executável gerado**: `dist/PhotoViewer-Lite-linux-x64/PhotoViewer-Lite`

### Características das Builds

- **Portáteis**: Não requerem instalação
- **Independentes**: Incluem runtime do Electron
- **Otimizadas**: ~285-293 MB por plataforma
- **Cross-compilation**: Pode buildar para Linux a partir do Windows

---

## 🎮 Guia de Uso

### Controles Básicos

| Ação                  | Método                                      |
| --------------------- | ------------------------------------------- |
| **Abrir Imagem**      | Botão "Abrir Imagem" ou arrastar arquivo    |
| **Navegar**           | Setas ←/→ do teclado ou botões na interface |
| **Pré-visualização**  | Botão "Pré-visualizar" ou `Ctrl+Shift+P`    |
| **Fechar Imagem**     | Botão "Fechar Imagem"                       |
| **Gerenciar Energia** | Botão ⚡ na barra de título                 |

### Atalhos Avançados

| Atalho         | Função                              |
| -------------- | ----------------------------------- |
| `Ctrl+Alt+←`   | Ajustar janela para metade esquerda |
| `Ctrl+Alt+→`   | Ajustar janela para metade direita  |
| `Ctrl+Alt+↑`   | Maximizar janela                    |
| `Ctrl+Alt+↓`   | Restaurar tamanho padrão            |
| `Ctrl+Shift+P` | Abrir janela de pré-visualização    |

### Sistema de Bandeja

- **Minimizar**: Clique no X para enviar para bandeja
- **Restaurar**: Clique no ícone da bandeja
- **Fechar Completamente**: Menu de contexto da bandeja

---

## 🔧 Desenvolvimento

### Estrutura de Processos

O PhotoViewer Lite segue a arquitetura multi-processo do Electron:

- **Main Process** (`main.js`): Gerencia janelas, sistema e APIs nativas
- **Renderer Process** (`renderer.js`): Interface do usuário e interações
- **Preload Script** (`preload.js`): Ponte segura entre main e renderer

### APIs Principais

```javascript
// Controles de janela
window.electronAPI.minimize();
window.electronAPI.maximizeRestore();
window.electronAPI.close();

// Manipulação de imagens
window.electronAPI.openImage();
window.electronAPI.nextImage();
window.electronAPI.previousImage();

// Gerenciamento de energia
window.electronAPI.togglePowerSaveBlocker();
window.electronAPI.getSystemInfo();
window.electronAPI.optimizeResources();
```

### Hot Reload

Durante o desenvolvimento, o `electron-reload` monitora mudanças nos arquivos e recarrega automaticamente a aplicação.

---

## 🎨 Personalização

### Temas e Estilos

O arquivo `styles.css` contém toda a estilização da aplicação:

- **Variáveis CSS**: Cores e dimensões centralizadas
- **Glassmorphism**: Efeitos de vidro e transparência
- **Responsividade**: Adaptação a diferentes tamanhos de tela
- **Animações**: Transições suaves e feedback visual

### Sistema de Notificações

Personalize notificações em `notifications.js`:

```javascript
const notification = new NotificationSystem();
notification.show("Título", "Mensagem", "success");
```

Tipos disponíveis: `success`, `warning`, `error`, `info`

---

## 🐛 Troubleshooting

### Problemas Comuns

| Problema                  | Solução                                                  |
| ------------------------- | -------------------------------------------------------- |
| **Erro ao buildar**       | Execute `npm install` e tente novamente                  |
| **Imagem não carrega**    | Verifique se o formato é suportado (JPG, PNG, GIF, etc.) |
| **Janela não abre**       | Verifique se não há outro processo rodando               |
| **Atalhos não funcionam** | Execute como administrador (Windows)                     |

### Logs e Debug

- **Modo Desenvolvimento**: Abra DevTools com `Ctrl+Shift+I`
- **Logs do Sistema**: Verifique console do terminal
- **Arquivos de Estado**: Localizados em `%APPDATA%/imageviewerelectron/`

---

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. **Fork** o projeto
2. **Crie** uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra** um Pull Request

### Diretrizes

- Mantenha o código limpo e documentado
- Teste em múltiplas plataformas quando possível
- Siga os padrões de código existentes
- Atualize a documentação conforme necessário

---

## 📄 Licença

Este projeto está licenciado sob a **MIT License** - veja o arquivo [LICENSE](LICENSE) para detalhes.

---

## 👨‍💻 Autor

**Jamerson Nascimento**

- GitHub: [@jamersonnascimento](https://github.com/jamersonnascimento)
- Email: [seu-email@exemplo.com](mailto:seu-email@exemplo.com)

---

## 🙏 Agradecimentos

- **Professor Alexandre Ferreira** - Proposta do desafio e orientação
- **Comunidade Electron** - Framework incrível e documentação
- **Comunidade Open Source** - Inspiração e recursos

---

## 📊 Status do Projeto

- ✅ **Funcionalidades Core**: Completas
- ✅ **Interface**: Design moderno implementado
- ✅ **Builds Multiplataforma**: Windows e Linux
- ✅ **Documentação**: Completa e atualizada
- 🔄 **Melhorias Futuras**: Suporte a macOS, mais formatos de imagem

---

<div align="center">

**⭐ Se este projeto foi útil, considere dar uma estrela!**

[🐛 Reportar Bug](https://github.com/jamersonnascimento/ImageViewerElectron/issues) • [💡 Sugerir Feature](https://github.com/jamersonnascimento/ImageViewerElectron/issues) • [📚 Documentação](BUILD.md)

</div>
