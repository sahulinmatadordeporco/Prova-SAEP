const pool = require('../db');

exports.createTarefa = async (req, res) => {
  const { titulo, descricao, prioridade, usuario_id } = req.body;
  let { status } = req.body;
  if (!status) {
      status = 'fazer';
  }

  try {
    const result = await pool.query(
      'INSERT INTO tarefas (titulo, descricao, prioridade, status, usuario_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [titulo, descricao, prioridade, status, usuario_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === '23503') {
        return res.status(400).json({ error: 'Erro: O usuario_id fornecido não existe.' });
    }
    console.error('Erro ao cadastrar tarefa:', error);
    res.status(500).json({ error: 'Erro interno ao cadastrar tarefa.' });
  }
};

exports.getAllTarefas = async (req, res) => {
  try {
    const query = `
      SELECT 
        t.id, t.titulo, t.descricao, t.prioridade, t.status, t.data_criacao,
        t.usuario_id, u.nome as usuario_nome, u.email as usuario_email
      FROM tarefas t
      JOIN usuario u ON t.usuario_id = u.id
      ORDER BY t.data_criacao DESC`;
      
    const result = await pool.query(query);
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Erro ao buscar tarefas:', error);
    res.status(500).json({ error: 'Erro interno ao buscar tarefas.' });
  }
};

exports.updateTarefa = async (req, res) => {
  const id = parseInt(req.params.id);
  const { titulo, descricao, prioridade, status } = req.body;
  
  const updates = [];
  const values = [];
  let paramCount = 1;

  if (titulo !== undefined) { updates.push(`titulo = $${paramCount++}`); values.push(titulo); }
  if (descricao !== undefined) { updates.push(`descricao = $${paramCount++}`); values.push(descricao); }
  if (prioridade !== undefined) { updates.push(`prioridade = $${paramCount++}`); values.push(prioridade); }
  if (status !== undefined) { updates.push(`status = $${paramCount++}`); values.push(status); }

  if (updates.length === 0) {
    return res.status(400).json({ error: 'Nenhum campo para atualizar foi fornecido.' });
  }

  values.push(id); 

  try {
    const result = await pool.query(
      `UPDATE tarefas SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Tarefa não encontrada.' });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Erro ao atualizar tarefa:', error);
    res.status(500).json({ error: 'Erro interno ao atualizar tarefa.' });
  }
};


exports.deleteTarefa = async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const result = await pool.query('DELETE FROM tarefas WHERE id = $1 RETURNING id', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Tarefa não encontrada.' });
    }
    res.status(200).json({ message: `Tarefa ${id} deletada com sucesso.` });
  } catch (error) {
    console.error('Erro ao deletar tarefa:', error);
    res.status(500).json({ error: 'Erro interno ao deletar tarefa.' });
  }
};