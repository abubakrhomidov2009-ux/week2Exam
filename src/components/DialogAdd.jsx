import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';

export default function DialogAdd({ open, handleClose, addUser }) {
  const [name, setName] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [file, setFile] = React.useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim()) return;

    addUser(name, description, file);

    setName('');
    setDescription('');
    setFile(null);
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
      <DialogTitle>Add New Item</DialogTitle>
      
      <form onSubmit={handleSubmit} id="add-todo-form">
        <DialogContent className="flex flex-col gap-4" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <TextField
            autoFocus
            required
            margin="dense"
            label="Name"
            type="text"
            fullWidth
            variant="outlined"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            margin="dense"
            label="Description"
            type="text"
            fullWidth
            variant="outlined"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div style={{ marginTop: '8px' }}>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '4px', color: '#666' }}>
              Upload Image
            </label>
            <input 
              type="file" 
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>

        </DialogContent>
        
        <DialogActions>
          <Button onClick={handleClose} color="inherit">Cancel</Button>
          <Button type="submit" form="add-todo-form" variant="contained" color="primary">
            Save Item
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}