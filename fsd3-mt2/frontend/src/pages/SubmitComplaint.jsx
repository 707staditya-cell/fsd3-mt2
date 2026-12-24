import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ComplaintForm from "../components/ComplaintForm";
import { createComplaint } from "../services/complaint.service";

function SubmitComplaint() {
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (form) => {
    setSubmitting(true);
    setMessage("");
    try {
      await createComplaint(form);
      navigate("/complaints", { state: { success: "Complaint submitted successfully." } });
      return true;
    } catch (error) {
      setMessage(error.message);
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  return <div className="page narrow-page">
    <div className="page-heading"><p className="eyebrow">WE'RE HERE TO HELP</p><h1>Submit a Complaint</h1><p>Tell us about the facility issue so the campus team can take action.</p></div>
    {message && <div className="alert error">{message}</div>}
    <ComplaintForm onSubmit={handleSubmit} submitting={submitting} />
  </div>;
}

export default SubmitComplaint;
