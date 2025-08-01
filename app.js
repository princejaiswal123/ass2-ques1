const express = require('express');
const app = express();
 const todosRoutes = require('./routes/todos')

  app.use(express.json());
  app.use('/todos', todosRoutes);
app.use((req, res) => {
  res.status(404).send('404 Not Found')
})
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))