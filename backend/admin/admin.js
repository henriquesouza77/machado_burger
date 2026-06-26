// ==========================================
// 1. FUNÇÕES UTILITÁRIAS E GLOBAIS
// ==========================================
window.openModal = function(modalElement) {
  if (!modalElement) return;
  modalElement.classList.remove('hidden');
  modalElement.setAttribute('aria-hidden', 'false');
};

window.closeModal = function(modalElement) {
  if (!modalElement) return;

  if (document.activeElement) {
    document.activeElement.blur();
  }

  modalElement.classList.add('hidden');
  modalElement.setAttribute('aria-hidden', 'true');
};

function formatCurrency(value) {
  const n = Number(value || 0);
  return `R$ ${n.toFixed(2).replace('.', ',')}`;
}

function formatDateTime(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleString('pt-BR');
  } catch {
    return '-';
  }
}

function statusLabel(status) {
  const map = {
    'RECEBIDO': 'Recebido',
    'EM_PREPARO': 'Em preparo',
    'NA_ROTA': 'Na rota',
    'FINALIZADO': 'Finalizado'
  };
  return map[String(status)] || status;
}

function nextStatusOptions(current) {
  const cur = String(current || 'RECEBIDO');
  const order = ['RECEBIDO','EM_PREPARO','NA_ROTA','FINALIZADO'];
  const idx = order.indexOf(cur);
  if (idx < 0) return [];
  return order.slice(idx + 1);
}

let cachedOrders = [];

// ==========================================
// 2. COMUNICAÇÃO COM O BACKEND (API)
// ==========================================
async function apiGetOrders() {
  const res = await fetch('/api/admin/orders', { cache: 'no-store' });
  if (!res.ok) throw new Error('Não autorizado ou erro ao buscar pedidos.');
  return res.json();
}

async function apiPatchStatus(orderId, status) {
  console.log('ENVIANDO STATUS:', status);

  const res = await fetch(`/api/admin/orders/${orderId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });

  const texto = await res.text();
  console.log('RESPOSTA BACKEND:', texto);

  if (!res.ok) {
    throw new Error(texto);
  }

  return JSON.parse(texto);
}

async function apiConfirmWhatsapp(code) {
  const res = await fetch('/api/admin/orders/confirm-whatsapp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code })
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Erro ao confirmar código.');
  }
  return res.json();
}

async function apiCloseDay() {
  const res = await fetch('/api/admin/relatorios/fechar-expediente', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Erro ao finalizar expediente.');
  }
  return res.json();
}

function toast(msg) {
  const container = document.getElementById('toast-container') || document.body;
  const div = document.createElement('div');
  div.className = 'toast-alert';
  div.textContent = msg;
  container.appendChild(div);
  setTimeout(() => div.remove(), 4000);
}

function showReportModal() {
  const modal = document.getElementById('report-modal');
  if (!modal) return;
  
  const today = new Date().toLocaleDateString('pt-BR');
  const sub = document.getElementById('report-subtitle');
  if (sub) sub.textContent = today;

  const finished = cachedOrders.filter(o => o.status === 'FINALIZADO');
  const totalMoney = finished.reduce((acc, o) => acc + Number(o.totalAmount || 0), 0);

  const mGrid = document.getElementById('report-metrics');
  if (mGrid) {
    mGrid.innerHTML = `
      <div class="metric-card">
        <span>Pedidos Concluídos</span>
        <strong>${finished.length}</strong>
      </div>
      <div class="metric-card">
        <span>Faturamento Bruto</span>
        <strong>${formatCurrency(totalMoney)}</strong>
      </div>
      <div class="metric-card">
        <span>Total de Pedidos</span>
        <strong>${cachedOrders.length}</strong>
      </div>
    `;
  }

  const prodMap = {};
  cachedOrders.forEach(o => {
    (o.items || []).forEach(it => {
      const name = it.product_name;
      const qty = Number(it.qty || 1);
      prodMap[name] = (prodMap[name] || 0) + qty;
    });
  });

  const sortedProds = Object.entries(prodMap).sort((a, b) => b[1] - a[1]);
  const pList = document.getElementById('report-products');
  if (pList) {
    if (sortedProds.length === 0) {
      pList.innerHTML = '<li>Nenhum item vendido.</li>';
    } else {
      pList.innerHTML = sortedProds.map(([name, qty]) => `
        <li><strong>${qty}x</strong> ${name}</li>
      `).join('');
    }
  }

  window.openModal(modal);
}

// ==========================================
// 3. RENDERIZAÇÃO DOS CARDS
// ==========================================
function renderOrders(orders) {
  cachedOrders = orders;
  const body = document.getElementById('orders-body');
  if (!body) return;

  if (orders.length === 0) {
    body.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; color: var(--muted); padding: 40px;">Nenhum pedido no momento.</div>';
    return;
  }

  body.innerHTML = orders.map((o) => {
    const itemsSummary = (o.items || []).reduce((acc, it) => acc + (it.qty || 1), 0);
    const total = formatCurrency(o.totalAmount);
    const currentStatus = statusLabel(o.status);
    
    let statusBg = "rgba(255,255,255,0.1)";
    let statusColor = "var(--muted)";
    if(o.status === 'RECEBIDO') { statusBg = "rgba(255,77,109,0.2)"; statusColor = "var(--danger)"; }
    if(o.status === 'EM_PREPARO') { statusBg = "rgba(255,140,66,0.2)"; statusColor = "var(--primary2)"; }
    if(o.status === 'NA_ROTA') { statusBg = "rgba(255,107,0,0.2)"; statusColor = "var(--primary)"; }
    if(o.status === 'FINALIZADO') { statusBg = "rgba(40,167,69,0.2)"; statusColor = "#4ade80"; }

    return `
      <div class="metric-card order-card" data-id="${o.id}">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
          <strong style="font-size: 26px; color: var(--text); font-family: 'Bebas Neue', sans-serif; letter-spacing: 1px;">#${o.orderNumber || '-'}</strong>
          <span style="background: ${statusBg}; color: ${statusColor}; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: bold; text-transform: uppercase;">${currentStatus}</span>
        </div>
        <div style="font-size: 18px; font-weight: 600; margin-bottom: 4px; color: var(--text);">${o.customerName}</div>
        <div style="color: var(--muted); font-size: 13px; margin-bottom: 16px;"><i class="fa-solid fa-clock"></i> ${formatDateTime(o.createdAt).split(' ')[1] || '-'}</div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto; padding-top: 14px; border-top: 1px solid var(--border);">
          <span style="font-size: 13px; color: var(--muted);">${itemsSummary} item(ns)</span>
          <strong style="font-size: 16px; color: var(--primary);">${total}</strong>
        </div>
      </div>
    `;
  }).join('');
}

// ==========================================
// 4. MODAL DINÂMICO DO PEDIDO
// ==========================================
function openOrderModal(orderId) {
  const order = cachedOrders.find(o => String(o.id) === String(orderId));
  if (!order) return;

  const oldModal = document.getElementById('dynamic-order-modal');
  if (oldModal) oldModal.remove();

  let addressHtml = '<span style="color:var(--primary2)">Retirada no balcão</span>';
  if (order.address && (order.address.street || order.address.neighborhood)) {
    const addressParts = [
      `${order.address.street || ''}, ${order.address.number || ''}`.trim(),
      order.address.neighborhood,
      order.address.complement ? `(${order.address.complement})` : null,
      order.address.city,
    ].filter(Boolean).join(' - ');
    if (addressParts.trim().length > 3) {
      addressHtml = addressParts;
    }
  }

  const itemsList = (order.items || []).map(it => {
    const qty = it.qty || 1;
    return `<li style="margin-bottom: 8px; border-bottom: 1px dashed rgba(255,255,255,0.05); padding-bottom: 8px;">
              <strong style="color: var(--primary);">${qty}x</strong> ${it.product_name}
            </li>`;
  }).join('');

  const opts = nextStatusOptions(order.status);
  const buttonsHtml = opts.map((st) => {
    const isPrimary = st === 'FINALIZADO' || st === 'NA_ROTA';
    const btnClass = isPrimary ? 'btn-primary' : 'btn-secondary';
    return `
      <button class="btn ${btnClass} status-btn" data-id="${order.id}" data-status="${st}" type="button" style="flex: 1; text-align:center;">
        ${statusLabel(st)}
      </button>
    `;
  }).join('');
  const finalFoot = buttonsHtml || '<div style="color: #4ade80; width: 100%; text-align: center; font-weight: bold;"><i class="fa-solid fa-check-circle"></i> Pedido Finalizado</div>';

  const modalDiv = document.createElement('div');
  modalDiv.id = 'dynamic-order-modal';
  modalDiv.className = 'modal'; 
  modalDiv.innerHTML = `
    <div class="modal-backdrop" onclick="document.getElementById('dynamic-order-modal').remove()"></div>
    <div class="modal-card" style="max-width: 500px;">
      <div class="modal-head">
        <div>
          <h3 style="color: var(--primary); font-size: 28px; margin: 0;">Pedido #${order.orderNumber || '-'}</h3>
          <p style="font-size: 14px; font-weight: bold; margin-top: 4px;">Status: ${statusLabel(order.status)}</p>
        </div>
        <button class="btn-icon" type="button" onclick="document.getElementById('dynamic-order-modal').remove()">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="modal-body">
        <div style="margin-bottom: 16px;">
          <div style="color: var(--muted); font-size: 12px; margin-bottom: 4px;">Cliente</div>
          <div style="font-weight: 600; font-size: 16px;">${order.customerName}</div>
          <div style="font-size: 13px; color: var(--primary);"><i class="fa-brands fa-whatsapp"></i> ${order.customerPhone}</div>
        </div>
        <div style="margin-bottom: 16px;">
          <div style="color: var(--muted); font-size: 12px; margin-bottom: 4px;">Endereço de Entrega</div>
          <div style="font-size: 14px; line-height: 1.4;">${addressHtml}</div>
        </div>
        <div style="margin-bottom: 16px;">
          <div style="color: var(--muted); font-size: 12px; margin-bottom: 4px;">Forma de Pagamento</div>
          <div style="font-size: 14px; font-weight: bold;">${order.paymentMethod}</div>
        </div>
        <div style="padding: 16px; background: rgba(0,0,0,0.2); border-radius: 12px; border: 1px solid var(--border);">
          <div style="color: var(--muted); font-size: 12px; margin-bottom: 12px; text-transform: uppercase; font-weight: bold;">Resumo dos Itens</div>
          <ul style="list-style: none; margin: 0; padding: 0; font-size: 14px;">${itemsList}</ul>
          <div style="margin-top: 12px; padding-top: 12px; display: flex; justify-content: space-between; font-weight: bold; font-size: 18px;">
            <span>Total:</span>
            <span style="color: var(--primary);">${formatCurrency(order.totalAmount)}</span>
          </div>
        </div>
      </div>

      <div class="modal-foot" style="display: flex; gap: 10px; flex-wrap: wrap;">
        ${finalFoot}
      </div>
    </div>
  `;

  document.body.appendChild(modalDiv);
}

// ==========================================
// 5. INICIALIZAÇÃO DOS EVENTOS GERAIS
// ==========================================
async function init() {
  const logout = document.getElementById('btn-logout');
  if (logout) {
    logout.addEventListener('click', async () => {
      await fetch('/api/admin/logout', { method: 'POST' }).catch(() => null);
      location.href = '/backend/admin/login.html';
    });
  }

  // Modais de Confirmação e Relatório
  const reportBtn = document.getElementById('btn-report');
  const confirmModal = document.getElementById('confirm-close-modal');
  const reportModal = document.getElementById('report-modal');

  // Abrir Confirmação
  if (reportBtn) {
    reportBtn.addEventListener('click', () => window.openModal(confirmModal));
  }

  // Fechar Confirmação (Cancelar)
  const btnCancelClose = document.getElementById('btn-cancel-close');
  const btnCloseConfirm = document.getElementById('btn-close-confirm');
  if (btnCancelClose) btnCancelClose.addEventListener('click', () => window.closeModal(confirmModal));
  if (btnCloseConfirm) btnCloseConfirm.addEventListener('click', () => window.closeModal(confirmModal));

  // Ação de Confirmar Fechamento
  const btnConfirmAction = document.getElementById('btn-confirm-close-action');
  if (btnConfirmAction) {
    btnConfirmAction.addEventListener('click', async () => {
      try {
        // 1. Gera o relatório visual (usando dados atuais)
        showReportModal();
        
        // 2. Fecha o modal de confirmação
        window.closeModal(confirmModal);

        // 3. Chama o backend para salvar relatório e zerar pedidos
        await apiCloseDay();
        
        toast('Expediente finalizado e pedidos zerados!');
        
        // 4. Recarrega a lista (que deve vir vazia)
        const orders = await apiGetOrders();
        renderOrders(orders);
      } catch (err) {
        toast('Erro ao finalizar: ' + err.message);
      }
    });
  }

  // Eventos do Modal de Relatório
  const close1 = document.getElementById('btn-close-report');
  const close2 = document.getElementById('btn-close-report-2');
  
  if (reportModal) {
    reportModal.addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-close-modal')) window.closeModal(reportModal);
    });
  }
  if (close1) close1.addEventListener('click', () => window.closeModal(reportModal));
  if (close2) close2.addEventListener('click', () => window.closeModal(reportModal));

  // Confirmação do código do WhatsApp
  const confirmBtn = document.getElementById('btn-confirm-whatsapp');
  const codeInput = document.getElementById('whatsapp-code-input');
  if (confirmBtn && codeInput) {
    confirmBtn.addEventListener('click', async () => {
      const code = codeInput.value.trim().toUpperCase();
      if (!code) return toast('Informe o código do WhatsApp.');
      try {
        await apiConfirmWhatsapp(code);
        toast('Pedido confirmado e liberado no painel.');
        codeInput.value = '';
        const orders = await apiGetOrders();
        renderOrders(orders);
      } catch (err) {
        toast(String(err.message || err));
      }
    });
  }

  // Ouvir cliques globais (Cards e Botões do modal injetado)
  document.body.addEventListener('click', async (e) => {
    const btn = e.target.closest('.status-btn');
    if (btn) {
      e.stopPropagation(); 
      const orderId = btn.dataset.id;
      const status = btn.dataset.status;
      if (!orderId || !status) return;

      try {
        await apiPatchStatus(orderId, status);
        toast('Status atualizado.');
        
        const dynModal = document.getElementById('dynamic-order-modal');
        if (dynModal) dynModal.remove();
        
        const orders = await apiGetOrders();
        renderOrders(orders);
      } catch (err) {
        toast(String(err.message || err));
      }
      return;
    }

    const card = e.target.closest('.order-card');
    if (card) {
      openOrderModal(card.dataset.id);
    }
  });

  // Carregamento Inicial
  try {
    const orders = await apiGetOrders();
    renderOrders(orders);
  } catch (err) {
    toast(String(err.message || err));
    if (!location.href.includes('login.html')) {
        location.href = '/backend/admin/login.html';
    }
  }

  // Refresh automático (a cada 12s)
  setInterval(async () => {
    try {
      const orders = await apiGetOrders();
      cachedOrders = orders;
      const dynModal = document.getElementById('dynamic-order-modal');
      if (!dynModal) {
        renderOrders(orders);
      }
    } catch (err) {
      console.error('Erro no refresh:', err);
    }
  }, 12000);
}

document.addEventListener('DOMContentLoaded', init);
