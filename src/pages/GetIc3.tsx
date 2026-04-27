import { useEffect, useState } from "react";
import styled from "styled-components";
import TopNav from "../components/TopNav";
import MidNav from "../components/MidNav";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import FooterEnd from "../components/FooterEnd";
import { useAuth } from "../AuthContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const GetIC3 = () => {
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [isUSResident, setIsUSResident] = useState(true);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    residencyStatus: "US Resident",
    recoveryAmount: "",
    purchaseProofId: "",
    purchaseDate: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));

    if (id === "residencyStatus") {
      setIsUSResident(value === "US Resident");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API Call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success(
        "Application submitted! Please wait for an agent to contact you regarding payment and verification.",
      );
    } catch (err) {
      toast.error("Submission failed. Please check your network.");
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
        <Heading>IC3 Identification Portal</Heading>
        <InfoSection>
          <h3>Application Guidelines</h3>
          <p>
            The IC3 Complaint ID is a mandatory requirement for investigating
            internet-based fraud. Generating this ID is <strong>FREE</strong>{" "}
            for US Citizens and legal residents.
          </p>
          <p>
            <strong>International Applicants:</strong> Individuals outside the
            USA must provide proof of an item purchased directly from the USA
            (at least 1 month old) to verify their connection to US commerce.
            Otherwise, a mandatory identity verification and legal processing
            fee applies.
          </p>
        </InfoSection>

        <Form onSubmit={handleSubmit}>
          <SectionHeading>Personal Information</SectionHeading>
          <Label htmlFor="fullName">Full Name</Label>
          <Input
            id="fullName"
            value={formData.fullName}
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

          <Label htmlFor="residencyStatus">Residency Status</Label>
          <Select
            id="residencyStatus"
            value={formData.residencyStatus}
            onChange={handleChange}
          >
            <option value="US Resident">US Citizen / Resident (Free)</option>
            <option value="International">
              International Applicant (Processing Fee Required)
            </option>
          </Select>

          {!isUSResident && (
            <FeeNotice>
              <p>
                <strong>Non-Resident Verification Requirements:</strong>
              </p>
              <p>
                To waive verification fees, you must provide a US Purchase ID
                over 30 days old.
              </p>

              <Label htmlFor="purchaseProofId">US Purchase/Item ID</Label>
              <Input
                id="purchaseProofId"
                placeholder="Order or Tracking Number"
                value={formData.purchaseProofId}
                onChange={handleChange}
              />

              <Label htmlFor="purchaseDate">Date of Purchase</Label>
              <Input
                id="purchaseDate"
                type="date"
                value={formData.purchaseDate}
                onChange={handleChange}
              />
            </FeeNotice>
          )}

          <SectionHeading>Recovery & Processing Fees</SectionHeading>
          <Label htmlFor="recoveryAmount">Expected Recovery Amount ($)</Label>
          <Select
            id="recoveryAmount"
            value={formData.recoveryAmount}
            onChange={handleChange}
            required
          >
            <option value="">Select Range</option>
            <option value="0-3000">
              $1000 - $3,000 (Processing Fee: $250)
            </option>
            <option value="3000-10000">
              $3,000 - $10,000 (Processing Fee: $500)
            </option>
            <option value="10000-50000">
              $10,001 - $50,000 (Processing Fee: $900)
            </option>
            <option value="50000+">
              $50,000+ (Legal Consultation Required)
            </option>
          </Select>

          <SectionHeading>Payment Information</SectionHeading>
          <PaymentDetails>
            <p>
              Processing fees cover legal documentation, identity verification,
              and cross-border recovery efforts.
            </p>
            <p>
              <strong>Accepted Payment Methods:</strong>
            </p>
            <ul style={{ marginLeft: "20px", marginBottom: "15px" }}>
              <li>
                Cryptocurrency (BTC/USDT) for rapid international processing
              </li>
              <li>Secure Digital Gift Cards</li>
              <li>Zelle / CashApp (US Residents Only)</li>
            </ul>
            <p style={{ color: "#d9534f", fontWeight: "bold" }}>
              IMPORTANT: Please process all payments under the strict guidance
              of the dedicated agent in contact with you to ensure your
              transaction is correctly allocated to your Case ID.
            </p>
          </PaymentDetails>

          <Label htmlFor="description">Brief Incident Summary</Label>
          <TextArea
            id="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            required
          />

          <SubmitButton type="submit" disabled={loading}>
            {loading ? "Processing Application..." : "Request IC3 ID"}
          </SubmitButton>
        </Form>
      </Container>

      <Footer />
      <FooterEnd />
    </>
  );
};

// Styled Components
const Container = styled.div`
  padding: 40px 20px;
  max-width: 900px;
  margin: 0 auto;
`;

const Heading = styled.h1`
  color: #0a3d62;
  font-size: 2.2rem;
  text-align: center;
  margin-bottom: 1.5rem;
`;

const InfoSection = styled.div`
  background: #f8f9fa;
  padding: 20px;
  border-left: 5px solid #337ab7;
  margin-bottom: 2rem;
  line-height: 1.6;

  h3 {
    margin-bottom: 10px;
    color: #333;
  }
  p {
    font-size: 0.95rem;
    color: #555;
  }
`;

const SectionHeading = styled.h2`
  font-size: 1.3rem;
  color: #0a3d62;
  border-bottom: 2px solid #eee;
  padding-bottom: 8px;
  margin-top: 1rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
`;

const Label = styled.label`
  font-weight: 600;
  color: #333;
  margin-bottom: -0.8rem;
`;

const Input = styled.input`
  padding: 0.8rem;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

const Select = styled.select`
  padding: 0.8rem;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

const TextArea = styled.textarea`
  padding: 0.8rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  resize: vertical;
`;

const FeeNotice = styled.div`
  background: #fff4e5;
  padding: 15px;
  border-radius: 4px;
  border: 1px solid #ffe5cc;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const PaymentDetails = styled.div`
  background: #f1f1f1;
  padding: 15px;
  border-radius: 4px;
  font-size: 0.95rem;
  line-height: 1.5;
`;

const SubmitButton = styled.button`
  background-color: #0a3d62;
  color: white;
  padding: 1rem;
  font-weight: bold;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1.1rem;
  margin-top: 1rem;

  &:hover {
    background-color: #07406a;
  }
  &:disabled {
    background-color: #ccc;
  }
`;

export default GetIC3;
