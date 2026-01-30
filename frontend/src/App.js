import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import IssueList from './components/IssueList';
import IssueDetail from './components/IssueDetail';
import CreateIssue from './components/CreateIssue';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<IssueList />} />
          <Route path="/issue/:id" element={<IssueDetail />} />
          <Route path="/create" element={<CreateIssue />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
