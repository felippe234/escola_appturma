import conexao from "../database/conexao.js";

class TurmaRepository {
  async listarTodos() {
    const [rows] = await conexao.execute("SELECT * FROM turma");
    return rows;
  }

  async buscarPorId(id) {
    const [rows] = await conexao.execute("SELECT * FROM turma WHERE id = ?", [id]);
    return rows[0];
  }

  async criar(turma) {
    const [result] = await conexao.execute(
      `INSERT INTO turma (nome, ano_letivo, turno, sala, status)
       VALUES (?, ?, ?, ?, ?)`,
      [turma.nome, turma.ano_letivo, turma.turno, turma.sala, turma.status]
    );
    return { id: result.insertId, ...turma };
  }

  async atualizar(id, turma) {
    const [result] = await conexao.execute(
      `UPDATE turma
       SET nome = ?, ano_letivo = ?, turno = ?, sala = ?, status = ?
       WHERE id = ?`,
      [turma.nome, turma.ano_letivo, turma.turno, turma.sala, turma.status, id]
    );
    return result.affectedRows;
  }

  async deletar(id) {
    const [result] = await conexao.execute("DELETE FROM turma WHERE id = ?", [id]);
    return result.affectedRows;
  }
}

export default new TurmaRepository();
