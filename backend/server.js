import express from 'express';// Express ndi framework yau ita uri web server i pfesese dzi request 
import cors from 'cors';// zwi ita uri web browser i konekta na server
import mysql from 'mysql2/promise';//i longela zwithu ca db 

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MySQL connection
const pool = mysql.createPool({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: 'dzika.123',
  database: 'todo_app',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Ico sedza uri database i konekta hani
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('Connected to MySQL database successfully');
    connection.release();
  } catch (error) {
    console.error('Database connection failed:', error.message);
  }
};

testConnection();

//Heyi ndi Api yono ita crud yashu i shume
// Get all todos
app.get('/api/todos', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM todos ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching todos:', error);
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});

// Create new todo
app.post('/api/todos', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    const [result] = await pool.execute(
      'INSERT INTO todos (text, completed) VALUES (?, ?)',
      [text, false]
    );

    const [newTodo] = await pool.execute(
      'SELECT * FROM todos WHERE id = ?',
      [result.insertId]
    );

    res.json(newTodo[0]);
  } catch (error) {
    console.error('Error creating todo:', error);
    res.status(500).json({ error: 'Failed to create todo' });
  }
});

// Update todo
app.put('/api/todos/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { text, completed } = req.body;

    let query = 'UPDATE todos SET ';
    const params = [];

    if (text !== undefined) {
      query += 'text = ?';
      params.push(text);
    }

    if (completed !== undefined) {
      if (text !== undefined) query += ', ';
      query += 'completed = ?';
      params.push(completed);
    }

    query += ' WHERE id = ?';
    params.push(id);

    await pool.execute(query, params);

    const [updatedTodo] = await pool.execute(
      'SELECT * FROM todos WHERE id = ?',
      [id]
    );

    if (updatedTodo.length === 0) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json(updatedTodo[0]);
  } catch (error) {
    console.error('Error updating todo:', error);
    res.status(500).json({ error: 'Failed to update todo' });
  }
});

// Delete todo
app.delete('/api/todos/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const [result] = await pool.execute(
      'DELETE FROM todos WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json({ message: 'Todo deleted successfully' });
  } catch (error) {
    console.error('Error deleting todo:', error);
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});