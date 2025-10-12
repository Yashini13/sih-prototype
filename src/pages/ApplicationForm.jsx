import React, { useState } from "react";
import { User, Phone, CreditCard, FileText, Building2, DollarSign, Send, Shield, CheckCircle } from "lucide-react";

export default function ApplicationForm() {
  // const navigate = useNavigate(); // Commented out since useNavigate isn't available in this environment

  const [form, setForm] = useState({
    name: "",
    phone: "",
    idType: "",
    aadhaarNumber: "",
    voterNumber: "",
    panNumber: "",
    firNumber: "",
    reason: "",
    bankAccount: "",
    ifsc: "",
  });

  const [focusedField, setFocusedField] = useState("");
  const [completedFields, setCompletedFields] = useState(new Set());

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Track completed fields
    if (value.trim()) {
      setCompletedFields(prev => new Set([...prev, name]));
    } else {
      setCompletedFields(prev => {
        const newSet = new Set(prev);
        newSet.delete(name);
        return newSet;
      });
    }
  };

  const handleSubmit = (e) => {
    console.log("Submitted:", form);
    // navigate("/beneficiary/status"); // Would work with proper router setup
    alert("Application submitted successfully! Redirecting to status page...");
  };

  const getFieldIcon = (fieldName) => {
    const icons = {
      name: User,
      phone: Phone,
      idType: CreditCard,
      aadhaarNumber: CreditCard,
      voterNumber: CreditCard,
      panNumber: CreditCard,
      firNumber: FileText,
      reason: FileText,
      bankAccount: Building2,
      ifsc: Building2
    };
    return icons[fieldName] || User;
  };

  const FormField = ({ label, name, type = "text", placeholder, children, required = true, icon: Icon }) => {
    const isCompleted = completedFields.has(name);
    const isFocused = focusedField === name;
    
    return (
      <div className="space-y-2">
        <label className="flex items-center gap-2 font-medium text-slate-700">
          {Icon && <Icon className="w-4 h-4 text-slate-500" />}
          {label}
          {required && <span className="text-red-500">*</span>}
          {isCompleted && <CheckCircle className="w-4 h-4 text-emerald-500" />}
        </label>
        <div className={`relative transition-all duration-200 ${isFocused ? 'transform scale-[1.02]' : ''}`}>
          {children ? children : (
            <input
              type={type}
              name={name}
              placeholder={placeholder}
              value={form[name]}
              onChange={handleChange}
              onFocus={() => setFocusedField(name)}
              onBlur={() => setFocusedField("")}
              className={`w-full px-4 py-3 border-2 rounded-xl transition-all duration-200 bg-white
                ${isFocused 
                  ? 'border-blue-500 shadow-lg shadow-blue-100 ring-4 ring-blue-50' 
                  : isCompleted 
                    ? 'border-emerald-300 bg-emerald-50' 
                    : 'border-slate-200 hover:border-slate-300'
                }
                focus:outline-none placeholder-slate-400`}
              required={required}
            />
          )}
        </div>
      </div>
    );
  };

  const totalFields = 8; // Adjust based on required fields
  const completedCount = completedFields.size;
  const progressPercentage = (completedCount / totalFields) * 100;

    return (
    <div className="bg-gray-100 min-h-screen py-6 px-4">
      <div className="max-w-3xl mx-auto bg-white border border-gray-300 shadow-sm p-8">
        <h1 className="text-2xl font-bold text-blue-900 mb-6">Beneficiary Application Form</h1>

        {/* Personal Info */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold border-b-2 border-blue-600 pb-1 mb-4">
            Personal Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="Beneficiary Name">
              <input
                type="text"
                placeholder="Enter full name"
                className="border border-gray-300 px-3 py-2 w-full"
              />
            </FormField>
            <FormField label="Phone Number">
              <input
                type="tel"
                placeholder="10-digit mobile number"
                className="border border-gray-300 px-3 py-2 w-full"
              />
            </FormField>
          </div>
        </section>

        {/* ID Verification */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold border-b-2 border-green-600 pb-1 mb-4">
            ID Verification
          </h2>
          <FormField label="Select ID Type">
            <select className="border border-gray-300 px-3 py-2 w-full">
              <option value="">Select ID</option>
              <option value="aadhaar">Aadhaar Card</option>
              <option value="voter">Voter ID</option>
              <option value="pan">PAN Card</option>
            </select>
          </FormField>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="Aadhaar / Voter / PAN Number">
              <input
                type="text"
                placeholder="Enter ID number"
                className="border border-gray-300 px-3 py-2 w-full"
              />
            </FormField>
          </div>
        </section>

        {/* Caste and Income */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold border-b-2 border-pink-600 pb-1 mb-4">
            Caste and Income Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="Caste Certificate">
              <input type="file" className="border border-gray-300 px-3 py-2 w-full" />
            </FormField>
            <FormField label="Income Certificate">
              <input type="file" className="border border-gray-300 px-3 py-2 w-full" />
            </FormField>
          </div>
        </section>

        {/* Case Info */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold border-b-2 border-yellow-600 pb-1 mb-4">
            Case Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="FIR Number">
              <input
                type="text"
                placeholder="Enter FIR number"
                className="border border-gray-300 px-3 py-2 w-full"
              />
            </FormField>
            <FormField label="Reason for Compensation">
              <select className="border border-gray-300 px-3 py-2 w-full">
                <option value="">Select Reason</option>
                <option value="discrimination">Discrimination</option>
                <option value="unlawful">Unlawful Act</option>
              </select>
            </FormField>
          </div>
        </section>

        {/* Banking */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold border-b-2 border-purple-600 pb-1 mb-4">
            Banking Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="Bank Account Number">
              <input
                type="text"
                placeholder="Enter account number"
                className="border border-gray-300 px-3 py-2 w-full"
              />
            </FormField>
            <FormField label="IFSC Code">
              <input
                type="text"
                placeholder="Enter IFSC"
                className="border border-gray-300 px-3 py-2 w-full"
              />
            </FormField>
          </div>
        </section>

        {/* Submit */}
        <div className="text-center">
          <button
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3"
          >
            Submit Application
          </button>
          <p className="text-gray-600 text-xs mt-2">
            By submitting, you agree to the terms and conditions.
          </p>
        </div>
      </div>
    </div>
  );
}
