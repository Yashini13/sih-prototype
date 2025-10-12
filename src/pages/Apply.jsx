

import React, { useState } from "react";
import { Link } from "react-router-dom";

const SelectScheme = () => {
  const [selectedScheme, setSelectedScheme] = useState("");

  return (
    <div className="min-h-screen flex flex-col w-full bg-gray-50 p-6">
      <div className=" shadow-md rounded-xl p-8 w-full">
        <h1 className="text-2xl font-bold text-center mb-6 text-blue-900">
          Select Scheme / Act
        </h1>

        <label
          htmlFor="scheme"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Choose a scheme under which you want to apply:
        </label>

        <select
          id="scheme"
          className="w-full border border-gray-300 rounded-md p-3 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={selectedScheme}
          onChange={(e) => setSelectedScheme(e.target.value)}
        >
          <option value="">-- Select a Scheme or Act --</option>
          <option value="PCR Act, 1955">
            Protection of Civil Rights (PCR) Act, 1955
          </option>
          <option value="PoA Act">
            Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act
          </option>
          <option value="SC/ST Welfare">SC/ST Welfare Schemes</option>
          <option value="Educational Support">Educational Support Program</option>
        </select>

        {selectedScheme ? (
          <div className="text-center">
            <Link
              to="/beneficiary/application"
              state={{ scheme: selectedScheme }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-all duration-200"
            >
              Apply under selected scheme
            </Link>
          </div>
        ) : (
          <p className="text-gray-500 text-sm text-center">
            Please select a scheme to continue.
          </p>
        )}
      </div>
    </div>
  );
};

export default SelectScheme;
