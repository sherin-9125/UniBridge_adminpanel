import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Reports = () => {
    const [reports, setReports] = useState([]);

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        const res = await axios.get('http://localhost:8080/api/reports');
        setReports(res.data);
    };

    const deleteReport = async (id) => {
        if(window.confirm("Are you sure you want to delete this report?")) {
            await axios.delete(`http://localhost:8080/api/reports/${id}`);
            fetchReports(); // Refresh the list
        }
    };

    return (
        <div className="reports-container">
            <h2>System Reports</h2>
            <table>
                <thead>
                    <tr>
                        <th>Reporter</th>
                        <th>Reported Item</th>
                        <th>Reason</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {reports.map(report => (
                        <tr key={report.id}>
                            <td>{report.reporterName}</td>
                            <td>{report.reportedItem}</td>
                            <td>{report.reason}</td>
                            <td>{report.status}</td>
                            <td>
                                <button onClick={() => deleteReport(report.id)}>Remove</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Reports;