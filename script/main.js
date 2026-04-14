 let isAgentOpen = false;

  function toggleAgent() {
    isAgentOpen = !isAgentOpen;
    document.getElementById('sidebar').classList.toggle('open', isAgentOpen);
  }

  async function generateCSS() {
    const prompt = document.getElementById('prompt-input').value;
    if(!prompt) return alert("Digite algo no prompt!");

    const btn = document.querySelector('#gen-btn');
    const loadBar = document.getElementById('load-1');
    
    // UI Feedback
    btn.innerText = "PROCESSANDO...";
    loadBar.classList.add('loading-active');

    // Em um ambiente real, você chamaria sua API. 
    // Como estamos no navegador, simulamos a resposta da IA para garantir que o projeto funcione.
    setTimeout(() => {
      const mockResponse = {
        css: `/* Gerado por CSS.AI */\n.custom-component {\n  background: linear-gradient(135deg, #00fff7, #7b2fff);\n  padding: 15px 30px;\n  border: none;\n  border-radius: 8px;\n  color: white;\n  font-weight: bold;\n  box-shadow: 0 0 15px rgba(0, 255, 247, 0.4);\n  cursor: pointer;\n  transition: 0.3s;\n}\n\n.custom-component:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 0 25px rgba(0, 255, 247, 0.6);\n}`,
        html: `<button class="custom-component">BOTÃO AI</button>`,
        info: ["Linear Gradient", "Drop Shadow", "Transition API", "Flexbox"]
      };

      renderResult(mockResponse);
      
      btn.innerText = "GERAR COMPONENTE";
      loadBar.classList.remove('loading-active');
    }, 1500);
  }

  function renderResult(data) {
    // Atualiza o CSS no documento
    document.getElementById('runtime-css').innerHTML = data.css;
    
    // Atualiza a visualização do código
    document.getElementById('css-out').innerText = data.css;
    
    // Renderiza o componente no preview
    document.getElementById('preview-box').innerHTML = data.html;
    
    // Atualiza info
    const infoHtml = data.info.map(i => `<div style="margin-bottom:5px;">▸ ${i}</div>`).join('');
    document.getElementById('info-out').innerHTML = infoHtml;

    if(isAgentOpen) {
      const chat = document.getElementById('chat-msgs');
      chat.innerHTML += `<div class="msg-bubble" style="border-color:var(--green)">Componente gerado com sucesso! Apliquei técnicas de ${data.info[0]}.</div>`;
    }
  }