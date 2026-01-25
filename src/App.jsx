import { Layout } from './layouts/Layout';
import { Routes, Route } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Editor } from './pages/Editor';

function App() {
  return (
    <Routes>
      <Route path="/" element={
        <Layout>
          <Landing />
        </Layout>
      } />
      <Route path="/editor" element={<Editor />} />
    </Routes>
  );
}

export default App;
