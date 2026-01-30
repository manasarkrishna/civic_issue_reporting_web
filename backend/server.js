const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Validation helper functions
const validateIssue = (req, res, next) => {
  const { title, description, status } = req.body;
  
  // Validate title
  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
  }
  
  if (title.length > 200) {
    return res.status(400).json({ error: 'Title must be less than 200 characters' });
  }
  
  // Validate description
  if (description && typeof description !== 'string') {
    return res.status(400).json({ error: 'Description must be a string' });
  }
  
  if (description && description.length > 2000) {
    return res.status(400).json({ error: 'Description must be less than 2000 characters' });
  }
  
  // Validate status
  const validStatuses = ['open', 'in_progress', 'closed'];
  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Status must be one of: open, in_progress, closed' });
  }
  
  next();
};

// Routes

// GET /api/issues - Get all issues (with optional status filter)
app.get('/api/issues', (req, res) => {
  const { status } = req.query;
  let query = 'SELECT * FROM issues ORDER BY created_at DESC';
  let params = [];
  
  if (status) {
    const validStatuses = ['open', 'in_progress', 'closed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status filter' });
    }
    query = 'SELECT * FROM issues WHERE status = ? ORDER BY created_at DESC';
    params = [status];
  }
  
  db.all(query, params, (err, rows) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Internal server error' });
    }
    res.json(rows);
  });
});

// GET /api/issues/:id - Get single issue by ID
app.get('/api/issues/:id', (req, res) => {
  const { id } = req.params;
  
  if (!id || isNaN(id)) {
    return res.status(400).json({ error: 'Valid issue ID is required' });
  }
  
  db.get('SELECT * FROM issues WHERE id = ?', [id], (err, row) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Internal server error' });
    }
    
    if (!row) {
      return res.status(404).json({ error: 'Issue not found' });
    }
    
    res.json(row);
  });
});

// POST /api/issues - Create new issue
app.post('/api/issues', validateIssue, (req, res) => {
  const { title, description, status = 'open' } = req.body;
  
  const query = `
    INSERT INTO issues (title, description, status, created_at, updated_at)
    VALUES (?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
  `;
  
  db.run(query, [title.trim(), description || '', status], function(err) {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Internal server error' });
    }
    
    // Return the created issue
    db.get('SELECT * FROM issues WHERE id = ?', [this.lastID], (err, row) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ error: 'Internal server error' });
      }
      res.status(201).json(row);
    });
  });
});

// PUT /api/issues/:id - Update issue
app.put('/api/issues/:id', validateIssue, (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;
  
  if (!id || isNaN(id)) {
    return res.status(400).json({ error: 'Valid issue ID is required' });
  }
  
  // Check if issue exists first
  db.get('SELECT * FROM issues WHERE id = ?', [id], (err, row) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Internal server error' });
    }
    
    if (!row) {
      return res.status(404).json({ error: 'Issue not found' });
    }
    
    // Build update query dynamically based on provided fields
    const updates = [];
    const params = [];
    
    if (title !== undefined) {
      updates.push('title = ?');
      params.push(title.trim());
    }
    
    if (description !== undefined) {
      updates.push('description = ?');
      params.push(description || '');
    }
    
    if (status !== undefined) {
      updates.push('status = ?');
      params.push(status);
    }
    
    if (updates.length === 0) {
      return res.status(400).json({ error: 'At least one field must be provided for update' });
    }
    
    updates.push('updated_at = CURRENT_TIMESTAMP');
    params.push(id);
    
    const query = `UPDATE issues SET ${updates.join(', ')} WHERE id = ?`;
    
    db.run(query, params, function(err) {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ error: 'Internal server error' });
      }
      
      // Return the updated issue
      db.get('SELECT * FROM issues WHERE id = ?', [id], (err, updatedRow) => {
        if (err) {
          console.error('Database error:', err);
          return res.status(500).json({ error: 'Internal server error' });
        }
        res.json(updatedRow);
      });
    });
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down gracefully...');
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database connection closed.');
    }
    process.exit(0);
  });
});
