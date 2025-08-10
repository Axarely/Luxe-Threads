const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const supabase = require('./database');

const app = express();
const port = 3000;

app.use(cors()); // Enable CORS for all origins
app.use(bodyParser.json());

// Simple request logger middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - Body:`, req.body);
  next();
});

// Endpoint to save a new usuario
app.post('/usuarios', async (req, res) => {
  try {
    const {
      full_name,
      email,
      numero,
      direccion,
      preferencia_estilo,
      preferencia_color,
      preferencia_marca,
      medida_1,
      medida_2,
      medida_3,
      medida_4
    } = req.body;

    const { data, error } = await supabase
      .from('usuarios')
      .insert([
        {
          full_name,
          email,
          numero,
          direccion,
          preferencia_estilo,
          preferencia_color,
          preferencia_marca,
          medida_1,
          medida_2,
          medida_3,
          medida_4
        }
      ])
      .select();

    if (error) {
      console.error('Error inserting usuario:', error.message);
      return res.status(500).json({ error: error.message });
    }

    console.log('Usuario inserted successfully:', data[0]);
    res.status(201).json({ 
      message: 'Usuario saved successfully', 
      id: data[0].id,
      data: data[0]
    });
  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Endpoint to get all usuarios
app.get('/usuarios', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('usuarios')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching usuarios:', error.message);
      return res.status(500).json({ error: error.message });
    }

    res.status(200).json({ usuarios: data });
  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Endpoint to get a specific usuario by ID
app.get('/usuarios/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('usuarios')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ error: 'Usuario not found' });
      }
      console.error('Error fetching usuario:', error.message);
      return res.status(500).json({ error: error.message });
    }

    res.status(200).json({ usuario: data });
  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
