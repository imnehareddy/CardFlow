
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  User,
  Mail,
  IdCard,
  Wallet,
  Gauge,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  CheckCircle,
  Loader2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  submitApplication,
  type ApplicationRequest,
} from "../services/applicationService";

function ApplyCard() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<ApplicationRequest>({
    applicantName: "",
    email: "",
    nationalId: "",
    annualIncome: 0,
    creditScore: 750,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "annualIncome" || name === "creditScore"
          ? value === ""
            ? 0
            : Number(value)
          : value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError("");

    if (formData.applicantName.trim().length < 2) {
      setError("Please enter a valid applicant name.");
      return;
    }

    if (formData.annualIncome <= 0) {
      setError("Annual income must be greater than zero.");
      return;
    }

    if (formData.creditScore < 300 || formData.creditScore > 850) {
      setError("Credit score must be between 300 and 850.");
      return;
    }

    setLoading(true);

    try {
      const result = await submitApplication({
        ...formData,
        applicantName: formData.applicantName.trim(),
        email: formData.email.trim(),
        nationalId: formData.nationalId.trim(),
      });

      navigate("/result", {
        state: { application: result },
      });
    } catch (err: any) {
      const status = err.response?.status;

      if (status === 409) {
        setError(
          "An approved application already exists for this National ID."
        );
      } else if (status === 400) {
        setError(
          "Invalid application details. Please check your inputs."
        );
      } else {
        setError(
          err.response?.data?.message ||
            "Unable to submit application. Please check whether the backend is running."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-slate-300 rounded-lg py-3 pl-11 pr-4 text-sm text-slate-800 bg-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition placeholder:text-slate-400";

  const labelClass =
    "block text-sm font-medium text-slate-700 mb-2";

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900">
      <Navbar />

      <main className="max-w-7xl mx-auto px-5 md:px-8 py-12">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-700 mb-8 transition"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="mb-9">
          <p className="text-sm font-semibold text-blue-700 uppercase tracking-wider">
            Get started with CardFlow
          </p>

          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mt-3">
            Credit Card Application
          </h1>

          <p className="text-slate-500 mt-3 leading-7">
            Provide your details below to check your eligibility
            and apply for a virtual credit card.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-7 items-stretch">

          {/* LEFT INFORMATION PANEL */}
          <aside className="lg:col-span-2 bg-[#102B50] text-white rounded-xl p-7 md:p-9 flex flex-col justify-between">

            <div>
              <div className="flex items-center gap-3">
                <div className="bg-white/10 p-3 rounded-lg">
                  <CreditCard size={25} />
                </div>
                <div>
                  <p className="font-semibold text-lg">CardFlow</p>
                  <p className="text-xs text-blue-200">
                    Virtual Credit Card
                  </p>
                </div>
              </div>

              <h2 className="text-3xl font-semibold leading-snug mt-10">
                A simple way to begin your credit journey.
              </h2>

              <p className="text-sm text-slate-300 leading-7 mt-5">
                Complete your application and receive an automated
                eligibility decision. Approved applicants can
                proceed to virtual card activation.
              </p>

              {/* CARD PREVIEW */}
              <div className="mt-9 bg-[#1C416F] border border-white/10 rounded-xl p-5">
                <div className="flex justify-between items-center">
                  <span className="text-xs tracking-widest text-blue-100">
                    CARDFLOW
                  </span>
                  <CreditCard size={23} className="text-blue-100" />
                </div>

                <div className="mt-9">
                  <div className="w-10 h-7 rounded bg-[#D8C991]" />
                </div>

                <div className="mt-6 flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-blue-200 tracking-wider">
                      CARD TYPE
                    </p>
                    <p className="text-sm font-semibold mt-1">
                      VIRTUAL CREDIT CARD
                    </p>
                  </div>

                  <ShieldCheck size={24} className="text-blue-200" />
                </div>
              </div>
            </div>

            <div className="mt-10 space-y-5">

              <div className="flex gap-3 items-start">
                <CheckCircle size={19} className="text-emerald-300 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium">
                    Automated eligibility
                  </p>
                  <p className="text-xs text-blue-200 mt-1">
                    Your application is evaluated using predefined rules.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <ShieldCheck size={19} className="text-emerald-300 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium">
                    Secure activation
                  </p>
                  <p className="text-xs text-blue-200 mt-1">
                    Set a four-digit PIN after approval.
                  </p>
                </div>
              </div>

            </div>
          </aside>

          {/* RIGHT APPLICATION FORM */}
          <section className="lg:col-span-3 bg-white border border-slate-200 rounded-xl shadow-sm p-6 md:p-9">

            <div className="border-b border-slate-200 pb-5 mb-7">
              <h2 className="text-xl font-semibold">
                Applicant Information
              </h2>
              <p className="text-sm text-slate-500 mt-2">
                Fill in all the required fields to continue.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className={labelClass}>
                  Applicant Name
                </label>
                <div className="relative">
                  <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    name="applicantName"
                    placeholder="Enter your full name"
                    value={formData.applicantName}
                    onChange={handleChange}
                    className={inputClass}
                    minLength={2}
                    maxLength={100}
                    required
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Email Address
                </label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    placeholder="example@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  National ID
                </label>
                <div className="relative">
                  <IdCard size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    name="nationalId"
                    placeholder="Enter your National ID"
                    value={formData.nationalId}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label className={labelClass}>
                    Annual Income (₹)
                  </label>
                  <div className="relative">
                    <Wallet size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="number"
                      name="annualIncome"
                      placeholder="Enter income"
                      value={formData.annualIncome || ""}
                      onChange={handleChange}
                      className={inputClass}
                      min="1"
                      required
                    />
                  </div>
                  <p className="text-xs text-slate-400 mt-2">
                    Annual income in Indian Rupees.
                  </p>
                </div>

                <div>
                  <label className={labelClass}>
                    Credit Score
                  </label>
                  <div className="relative">
                    <Gauge size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="number"
                      name="creditScore"
                      placeholder="300–850"
                      value={formData.creditScore}
                      onChange={handleChange}
                      className={inputClass}
                      min="300"
                      max="850"
                      required
                    />
                  </div>
                  <p className="text-xs text-slate-400 mt-2">
                    Valid range: 300–850.
                  </p>
                </div>

              </div>

              {/* ELIGIBILITY NOTE */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <p className="text-sm font-semibold text-slate-800">
                  Eligibility information
                </p>
                <p className="text-xs text-slate-500 leading-6 mt-2">
                  A credit score of at least 600 and annual income
                  of at least ₹20,000 are required for approval.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-sm"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#163B72] hover:bg-[#102F5D] disabled:opacity-60 text-white font-medium py-3.5 rounded-lg flex items-center justify-center gap-2 transition"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Processing Application...
                  </>
                ) : (
                  <>
                    Submit Application
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

              <p className="text-xs text-center text-slate-400">
                Please ensure that all the information provided is accurate.
              </p>

            </form>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ApplyCard;
