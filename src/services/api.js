const API_URL = 'http://10.0.0.102:3000/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.mensagem || 'Erro na requisição');
  }

  return data;
}

export function listarFilmes() {
  return request('/filmes');
}

export function criarFilme(filme) {
  return request('/filmes', {
    method: 'POST',
    body: JSON.stringify(filme),
  });
}

export function atualizarFilme(id, filme) {
  return request(`/filmes/${id}`, {
    method: 'PUT',
    body: JSON.stringify(filme),
  });
}

export function deletarFilme(id) {
  return request(`/filmes/${id}`, {
    method: 'DELETE',
  });
}
