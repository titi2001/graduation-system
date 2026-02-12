import React, { useState } from 'react';
import Layout from '../components/Layout';
import { reportsAPI } from '../services/api';

const Reports = () => {
  const [activeReport, setActiveReport] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [supervisorId, setSupervisorId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [minGrade, setMinGrade] = useState('');
  const [maxGrade, setMaxGrade] = useState('');
  const [teacherId, setTeacherId] = useState('');

  const runReport = async (reportType) => {
    setLoading(true);
    setActiveReport(reportType);
    try {
      let response;
      switch (reportType) {
        case 'approved':
          response = await reportsAPI.getApprovedApplications();
          break;
        case 'keyword':
          if (!keyword) {
            alert('Please enter a keyword');
            setLoading(false);
            return;
          }
          response = await reportsAPI.searchByKeyword(keyword);
          break;
        case 'supervisor':
          if (!supervisorId) {
            alert('Please enter supervisor ID');
            setLoading(false);
            return;
          }
          response = await reportsAPI.getBySupervisor(supervisorId);
          break;
        case 'graduated':
          if (!startDate || !endDate) {
            alert('Please select both dates');
            setLoading(false);
            return;
          }
          response = await reportsAPI.getGraduatedStudents(
            new Date(startDate).toISOString(),
            new Date(endDate).toISOString()
          );
          break;
        case 'grades':
          if (!minGrade || !maxGrade) {
            alert('Please enter grade range');
            setLoading(false);
            return;
          }
          response = await reportsAPI.getThesesByGrade(minGrade, maxGrade);
          break;
        case 'negative':
          response = await reportsAPI.getNegativeReviewsCount();
          break;
        case 'average':
          if (!startDate || !endDate) {
            alert('Please select both dates');
            setLoading(false);
            return;
          }
          response = await reportsAPI.getAverageStudents(
            new Date(startDate).toISOString(),
            new Date(endDate).toISOString()
          );
          break;
        case 'successful':
          if (!teacherId) {
            alert('Please enter teacher ID');
            setLoading(false);
            return;
          }
          response = await reportsAPI.getSuccessfulDefenses(teacherId);
          break;
        default:
          break;
      }
      setResults(response?.data);
    } catch (error) {
      console.error('Error running report:', error);
      alert('Failed to run report');
      setResults(null);
    }
    setLoading(false);
  };

  const renderResults = () => {
    if (loading) return <div style={{ padding: '20px' }}>Loading...</div>;
    if (!results) return null;

    // Simple count results
    if (typeof results === 'object' && (results.count !== undefined || results.average !== undefined)) {
      return (
        <div style={{ padding: '20px', fontSize: '1.5rem', fontWeight: 'bold' }}>
          {results.count !== undefined ? `Count: ${results.count}` : `Average: ${results.average.toFixed(2)}`}
        </div>
      );
    }

    // Array results
    if (Array.isArray(results)) {
      if (results.length === 0) {
        return <div style={{ padding: '20px' }}>No results found</div>;
      }

      return (
        <table style={{ marginTop: '20px' }}>
          <thead>
            <tr>
              {Object.keys(results[0]).map((key) => (
                <th key={key}>{key}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {results.map((row, idx) => (
              <tr key={idx}>
                {Object.values(row).map((value, vidx) => (
                  <td key={vidx}>{value?.toString() || '-'}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    }

    return <pre>{JSON.stringify(results, null, 2)}</pre>;
  };

  return (
    <Layout>
      <div className="page-container">
        <h1>Reports</h1>

        <div className="reports-grid">
          {/* Approved Applications */}
          <div className="report-section">
            <h3>All Approved Applications</h3>
            <button className="btn btn-primary" onClick={() => runReport('approved')}>
              Run Report
            </button>
          </div>

          {/* Search by Keyword */}
          <div className="report-section">
            <h3>Search by Topic Keyword</h3>
            <div className="form-group">
              <input
                type="text"
                placeholder="Enter keyword"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <button className="btn btn-primary" onClick={() => runReport('keyword')}>
              Search
            </button>
          </div>

          {/* By Supervisor */}
          <div className="report-section">
            <h3>Applications by Supervisor</h3>
            <div className="form-group">
              <input
                type="number"
                placeholder="Supervisor ID"
                value={supervisorId}
                onChange={(e) => setSupervisorId(e.target.value)}
              />
            </div>
            <button className="btn btn-primary" onClick={() => runReport('supervisor')}>
              Run Report
            </button>
          </div>

          {/* Graduated Students */}
          <div className="report-section">
            <h3>Graduated Students in Period</h3>
            <div className="filters">
              <div className="form-group">
                <label>Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>
            <button className="btn btn-primary" onClick={() => runReport('graduated')}>
              Run Report
            </button>
          </div>

          {/* By Grade Range */}
          <div className="report-section">
            <h3>Theses by Grade Range</h3>
            <div className="filters">
              <div className="form-group">
                <label>Min Grade</label>
                <input
                  type="number"
                  step="0.01"
                  min="2"
                  max="6"
                  value={minGrade}
                  onChange={(e) => setMinGrade(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Max Grade</label>
                <input
                  type="number"
                  step="0.01"
                  min="2"
                  max="6"
                  value={maxGrade}
                  onChange={(e) => setMaxGrade(e.target.value)}
                />
              </div>
            </div>
            <button className="btn btn-primary" onClick={() => runReport('grades')}>
              Run Report
            </button>
          </div>

          {/* Negative Reviews Count */}
          <div className="report-section">
            <h3>Negative Reviews Count</h3>
            <button className="btn btn-primary" onClick={() => runReport('negative')}>
              Run Report
            </button>
          </div>

          {/* Average Students per Defense */}
          <div className="report-section">
            <h3>Average Students per Defense</h3>
            <div className="filters">
              <div className="form-group">
                <label>Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>
            <button className="btn btn-primary" onClick={() => runReport('average')}>
              Run Report
            </button>
          </div>

          {/* Successful Defenses by Teacher */}
          <div className="report-section">
            <h3>Successful Defenses by Teacher</h3>
            <div className="form-group">
              <input
                type="number"
                placeholder="Teacher ID"
                value={teacherId}
                onChange={(e) => setTeacherId(e.target.value)}
              />
            </div>
            <button className="btn btn-primary" onClick={() => runReport('successful')}>
              Run Report
            </button>
          </div>
        </div>

        {activeReport && (
          <div className="page-container" style={{ marginTop: '30px' }}>
            <h2>Results</h2>
            <div className="table-container">{renderResults()}</div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Reports;
