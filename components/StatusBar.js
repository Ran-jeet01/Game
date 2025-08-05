// components/StatusBar.js
import React from "react";

const StatusBar = () => (
  <div className="flex justify-between items-center p-4 text-sm text-gray-600 bg-gray-100">
    <div className="flex items-center space-x-1">
      <span className="font-medium">IMPOSTER</span>
      <span>12:06</span>
    </div>
    <div className="flex items-center space-x-1">
      <span>📶</span>
      <span>📱</span>
      <span className="bg-green-500 text-white px-1 rounded text-xs">38%</span>
    </div>
  </div>
);

export default StatusBar;
