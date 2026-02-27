import { useState } from 'react';

function App() {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', role: '' });
  const [editingId, setEditingId] = useState(null);

  // CREATE
  const handleAdd = () => {
    const newItem = { ...formData, id: Date.now() };
    setItems([...items, newItem]);
    setFormData({ name: '', email: '', role: '' });
  };

  // UPDATE
  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({ name: item.name, email: item.email, role: item.role });
  };

  const handleUpdate = () => {
    setItems(items.map(item =>
      item.id === editingId ? { ...item, ...formData } : item
    ));
    setEditingId(null);
    setFormData({ name: '', email: '', role: '' });
  };

  // DELETE
  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>CRUD App</h1>

      {/* FORM */}
      <input
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        placeholder="Name"
      />
      <input
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        placeholder="Email"
      />
      <input
        value={formData.role}
        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
        placeholder="Role"
      />

      {editingId ? (
        <button onClick={handleUpdate}>Update</button>
      ) : (
        <button onClick={handleAdd}>Add</button>
      )}

      {/* LIST */}
      <table border="1" style={{ marginTop: '20px', width: '100%' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.role}</td>
              <td>
                <button onClick={() => handleEdit(item)}>Edit</button>
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;