/**
 * ========================================
 * RENDERER.JS - LÓGICA DA NOVA INTERFACE
 * ========================================
 * 
 * Este arquivo contém toda a lógica do processo renderer (interface do usuário).
 * Responsável por:
 * - Controles da janela (minimizar, maximizar, fechar)
 * - Interface de usuário e interações
 * - Comunicação com o processo principal via electronAPI
 */

let currentImagePath = null;
let previewWindowOpen = false;

// DOM Elements
const elements = {
  minimizeBtn: document.getElementById('minimizeBtn'),
  maximizeBtn: document.getElementById('maximizeBtn'),
  closeBtn: document.getElementById('closeBtn'),
  closeImageBtn: document.getElementById('closeImageBtn'),
  openImageBtn: document.getElementById('openImageBtn'),
  previewToggle: document.getElementById('previewToggle'),
  dragArea: document.getElementById('dragArea'),
  imageDisplay: document.getElementById('imageDisplay'),
  currentImage: document.getElementById('currentImage'),
  imageInfo: document.getElementById('imageInfo'),
  statusText: document.getElementById('statusText'),
  windowState: document.getElementById('windowState'),
  imageName: document.getElementById('imageName'),
  imageSize: document.getElementById('imageSize'),
  imageDimensions: document.getElementById('imageDimensions'),
  maximizeIcon: document.querySelector('#maximizeBtn svg')
};

// Window Controls
elements.minimizeBtn.addEventListener('click', () => {
  window.electronAPI.send('window-control', 'minimize');
  updateStatus('Janela minimizada');
});

elements.maximizeBtn.addEventListener('click', () => {
  window.electronAPI.send('window-control', 'maximize');
});

elements.closeBtn.addEventListener('click', () => {
  window.electronAPI.send('window-control', 'close');
});

// Open Image
elements.openImageBtn.addEventListener('click', async () => {
  updateStatus('Abrindo seletor de arquivos...');
  try {
    const imageData = await window.electronAPI.invoke('open-image-dialog');
    if (imageData) {
      displayImage(imageData);
      updateStatus('Imagem carregada com sucesso');
    } else {
      updateStatus('Nenhuma imagem selecionada');
    }
  } catch (error) {
    console.error('Erro ao abrir imagem:', error);
    updateStatus('Erro ao abrir imagem');
  }
});

// Close Image
elements.closeImageBtn.addEventListener('click', () => {
  if (currentImagePath) {
    closeImage();
    updateStatus('Imagem fechada');
  }
});

// Preview Toggle
elements.previewToggle.addEventListener('click', () => {
  if (currentImagePath) {
    window.electronAPI.send('open-preview');
    previewWindowOpen = !previewWindowOpen;
    updateStatus(previewWindowOpen ? 'Janela de pré-visualização aberta' : 'Janela de pré-visualização fechada');
  } else {
    updateStatus('Carregue uma imagem para usar a pré-visualização');
  }
});

// Display Image Function
function displayImage(imageData) {
  elements.dragArea.style.opacity = '0';
  setTimeout(() => {
    elements.dragArea.classList.add('hidden');
    elements.imageDisplay.classList.remove('hidden');
    elements.imageInfo.classList.remove('hidden');
    elements.closeImageBtn.classList.remove('hidden');
  }, 300);

  elements.currentImage.src = imageData.dataUrl;
  currentImagePath = imageData.path;

  elements.imageName.textContent = imageData.name || 'Imagem sem nome';
  elements.imageSize.textContent = formatFileSize(imageData.size) || 'Tamanho desconhecido';
  elements.imageDimensions.textContent = imageData.width && imageData.height
    ? `${imageData.width} × ${imageData.height}`
    : 'Dimensões desconhecidas';
}

// Close Image Function
function closeImage() {
  elements.imageDisplay.classList.add('hidden');
  elements.imageInfo.classList.add('hidden');
  elements.closeImageBtn.classList.add('hidden');
  elements.dragArea.classList.remove('hidden');
  elements.dragArea.style.opacity = '1';

  elements.currentImage.src = '';
  currentImagePath = null;

  elements.imageName.textContent = '-';
  elements.imageSize.textContent = '-';
  elements.imageDimensions.textContent = '-';
}

// Update Status Function
function updateStatus(message) {
  elements.statusText.textContent = message;
  setTimeout(() => {
    elements.statusText.textContent = 'Pronto';
  }, 3000);
}

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'p') {
    e.preventDefault();
    elements.previewToggle.click();
  }

  if (e.key === 'ArrowRight' && currentImagePath) {
    window.electronAPI.send('next-image');
  } else if (e.key === 'ArrowLeft' && currentImagePath) {
    window.electronAPI.send('previous-image');
  }
});

// Drag and Drop Functionality
const setupDragAndDrop = () => {
  const dragArea = document.body; // Use body for full-window drop

  dragArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!currentImagePath) { // Only show visual feedback if no image is loaded
      elements.dragArea.style.background = 'rgba(59, 130, 246, 0.2)';
    }
  });

  dragArea.addEventListener('dragleave', (e) => {
    e.preventDefault();
    e.stopPropagation();
    elements.dragArea.style.background = '';
  });

  dragArea.addEventListener('drop', async (e) => {
    e.preventDefault();
    e.stopPropagation();
    elements.dragArea.style.background = '';

    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => file.type.startsWith('image/'));

    if (imageFile) {
      updateStatus('Processando imagem arrastada...');
      try {
        // Use main process to read the file securely
        const imageData = await window.electronAPI.invoke('load-image-from-path', imageFile.path);
        if (imageData) {
          displayImage(imageData);
          updateStatus('Imagem carregada via drag & drop');
        } else {
          updateStatus('Erro ao processar imagem arrastada');
        }
      } catch (error) {
        console.error('Erro ao processar imagem:', error);
        updateStatus('Erro ao processar imagem');
      }
    } else {
      updateStatus('Arquivo não é uma imagem válida');
    }
  });
};

// Utility Functions
function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Listen for IPC messages from Main process
if (window.electronAPI?.on) {
  window.electronAPI.on('window-state-updated', (state) => {
    const restoreIcon = '<path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM13 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2h-2z" />';
    const maximizeIcon = '<path d="M3 3h14v14H3V3zm1 1v12h12V4H4z" />';

    let stateText = 'Normal';
    if (state.isMaximized) {
      stateText = 'Maximizada';
      if (elements.maximizeIcon) {
        elements.maximizeIcon.innerHTML = restoreIcon;
      }
    } else {
      if (elements.maximizeIcon) {
        elements.maximizeIcon.innerHTML = maximizeIcon;
      }
    }
    elements.windowState.textContent = `Janela: ${stateText}`;
  });

  window.electronAPI.on('image-data', (imageData) => {
    if (imageData) {
      displayImage(imageData);
    }
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  updateStatus('PhotoViewer Lite iniciado');
  elements.openImageBtn.focus();
  setupDragAndDrop();
});

// Handle window resize for responsive behavior
window.addEventListener('resize', () => {
  const width = window.innerWidth;
  if (width < 600) {
    document.body.classList.add('compact-mode');
  } else {
    document.body.classList.remove('compact-mode');
  }
});

// Export functions for potential use by other scripts
window.PhotoViewerRenderer = {
  displayImage,
  closeImage,
  updateStatus,
  getCurrentImagePath: () => currentImagePath
};