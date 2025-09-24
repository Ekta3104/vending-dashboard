import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const AdminDashboard = () => {
  return (
    <div className="container-fluid p-4" style={{ backgroundColor: "#fdf6e3", minHeight: "100vh" }}>
      <h1 className="text-center mb-4" style={{ color: "#2c3e50" }}>
        Sanitary Pad Vending Machine - Admin Dashboard
      </h1>

      {/* Dashboard Stats */}
      <div className="row mb-4">
        <div className="col-md-3 mb-3">
          <div className="card text-center shadow" style={{ backgroundColor: "#ffffff" }}>
            <div className="card-body">
              <h5 className="card-title">Stock Available</h5>
              <p className="card-text display-6">250</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card text-center shadow" style={{ backgroundColor: "#ffffff" }}>
            <div className="card-body">
              <h5 className="card-title">Pads Dispensed Today</h5>
              <p className="card-text display-6">32</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card text-center shadow" style={{ backgroundColor: "#ffffff" }}>
            <div className="card-body">
              <h5 className="card-title">Revenue Collected</h5>
              <p className="card-text display-6">₹640</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card text-center shadow" style={{ backgroundColor: "#ffffff" }}>
            <div className="card-body">
              <h5 className="card-title">Machine Status</h5>
              <p className="card-text display-6 text-success">Online</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="row mb-4">
        <div className="col-md-6 mb-3">
          <div className="card p-3 shadow" style={{ backgroundColor: "#ffffff" }}>
            <h5>Stock Management</h5>
            <button className="btn btn-primary w-100 mb-2">Add Stock</button>
            <button className="btn btn-danger w-100">Set Low Stock Alert</button>
          </div>
        </div>
        <div className="col-md-6 mb-3">
          <div className="card p-3 shadow" style={{ backgroundColor: "#ffffff" }}>
            <h5>Machine Controls</h5>
            <button className="btn btn-warning w-100 mb-2">Lock Machine</button>
            <button className="btn btn-secondary w-100">Restart Machine</button>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="card shadow" style={{ backgroundColor: "#ffffff" }}>
        <div className="card-body">
          <h5 className="card-title mb-3">Recent Transactions</h5>
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Time</th>
                <th>Pads Dispensed</th>
                <th>Payment</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>10:15 AM</td>
                <td>2</td>
                <td>UPI</td>
                <td>₹40</td>
              </tr>
              <tr>
                <td>11:45 AM</td>
                <td>1</td>
                <td>Cash</td>
                <td>₹20</td>
              </tr>
              <tr>
                <td>01:20 PM</td>
                <td>3</td>
                <td>UPI</td>
                <td>₹60</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
