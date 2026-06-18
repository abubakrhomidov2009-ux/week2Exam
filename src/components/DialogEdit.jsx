import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';

export default function DialogEdit({ open, handleClose, editUser, editItem }) {
  const [name, setName] = React.useState('');
  const [description, setDescription] = React.useState('');

  React.useEffect(() => {
    if (editItem) {
      setName(editItem.name || '');
      setDescription(editItem.description || '');
    }
  }, [editItem, open]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim()) return;

    editUser(name, description);
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
      <DialogTitle>Edit Existing Item</DialogTitle>
      
      <form onSubmit={handleSubmit} id="edit-todo-form">
        <DialogContent style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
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

        </DialogContent>
        
        <DialogActions>
          <Button onClick={handleClose} color="inherit">Cancel</Button>
          <Button type="submit" form="edit-todo-form" variant="contained" color="secondary">
            Save Changes
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}