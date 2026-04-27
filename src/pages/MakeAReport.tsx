import { useState } from "react";
import styled from "styled-components";
import TopNav from "../components/TopNav";
import MidNav from "../components/MidNav";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import FooterEnd from "../components/FooterEnd";
import ChatBot from "../components/ChatBot";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const MakeAReport = () => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    title: "",
    ic3ComplaintId: "",
    caseId: "",
    details: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Final validation check before sending to the endpoint
    if (!formData.ic3ComplaintId || !formData.caseId) {
      toast.error("IC3 Complaint ID and Case ID are mandatory.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(
        "https://fbi-server.onrender.com/api/users/report",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );

      if (!res.ok) throw new Error("Failed to submit report");

      toast.success("Report submitted successfully!");
      setFormData({
        name: "",
        email: "",
        title: "",
        ic3ComplaintId: "",
        caseId: "",
        details: "",
      });
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <TopNav />
      <MidNav />
      <Navbar />
      <ToastContainer position="top-right" autoClose={3000} />

      <Container>
        <Heading>Make a Report</Heading>
        <SubText>
          <strong>IMPORTANT:</strong> To process your claim, you must provide
          your official IC3 Complaint ID and Police Case ID. Reports without
          these details cannot be investigated or processed.
        </SubText>

        <Form onSubmit={handleSubmit}>
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <Label htmlFor="title">Subject</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <Row>
            <div style={{ flex: 1 }}>
              <Label htmlFor="ic3ComplaintId">
                IC3 Complaint ID (Required)
              </Label>
              <Input
                id="ic3ComplaintId"
                placeholder="Enter IC3 ID"
                value={formData.ic3ComplaintId}
                onChange={handleChange}
                required
              />
            </div>
            <div style={{ flex: 1 }}>
              <Label htmlFor="caseId">Local Police Case ID (Required)</Label>
              <Input
                id="caseId"
                placeholder="Enter Case ID"
                value={formData.caseId}
                onChange={handleChange}
                required
              />
            </div>
          </Row>

          <Label htmlFor="details">Report Details</Label>
          <TextArea
            id="details"
            rows={6}
            placeholder="Provide a detailed account of the incident..."
            value={formData.details}
            onChange={handleChange}
            required
          />

          <SubmitButton type="submit" disabled={loading}>
            {loading ? " Submitting Report..." : " Submit Report"}
          </SubmitButton>
        </Form>
      </Container>

      <ChatBot />
      <Footer />
      <FooterEnd />
    </>
  );
};

export const Container = styled.div`
  padding: 10px 20px 60px 20px;
  max-width: 800px;
  margin: 0 auto;
`;

export const Heading = styled.h1`
  color: #337ab7;
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  text-align: center;
`;

export const SubText = styled.p`
  font-size: 1rem;
  text-align: center;
  color: #d9534f;
  margin-bottom: 2rem;
  line-height: 1.4;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const Row = styled.div`
  display: flex;
  gap: 1rem;
  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

export const Label = styled.label`
  font-weight: 600;
  font-size: 0.95rem;
  color: #333;
  display: block;
  margin-bottom: 0.5rem;
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border-radius: 5px;
  border: 1px solid #ccc;
  font-size: 1rem;
  box-sizing: border-box;

  &:focus {
    border-color: #337ab7;
    outline: none;
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border-radius: 5px;
  border: 1px solid #ccc;
  font-size: 1rem;
  resize: vertical;
  box-sizing: border-box;

  &:focus {
    border-color: #337ab7;
    outline: none;
  }
`;

export const SubmitButton = styled.button`
  padding: 1rem;
  background-color: #0a3d62;
  color: white;
  font-size: 1rem;
  font-weight: bold;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background-color: #07406a;
  }

  &:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
  }
`;

export default MakeAReport;
