
import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  CheckCircle,
  XCircle,
  CreditCard,
  ArrowRight,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

interface Application {
  applicationId: number;
  cardId?: number;
  cardNumber?: string;
  cardTier?: string;
  creditLimit?: number;
  message?: string;
  rejectionReason?: string | null;
  status: "APPROVED" | "REJECTED" | "PENDING";
}

function ApplicationResult() {
  const location = useLocation();

  const application = location.state?.application as
    | Application
    | undefined;

  if (!application) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex flex-col">
        <Navbar />

        <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-16 flex items-center justify-center">
          <div className="bg-white border border-slate-200 rounded-xl p-9 text-center max-w-lg w-full">
            <h1 className="text-2xl font-semibold text-slate-900">
              No Application Details Found
            </h1>

            <p className="text-sm text-slate-500 mt-3 leading-6">
              We couldn't find an application result. Please
              submit an application to view your status.
            </p>

            <Link
              to="/apply"
              className="inline-flex items-center gap-2 mt-7 bg-[#163B72] hover:bg-[#102F5D] text-white px-6 py-3 rounded-lg text-sm font-medium transition"
            >
              Apply Now
              <ArrowRight size={17} />
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  const approved = application.status === "APPROVED";
  const rejected = application.status === "REJECTED";

  const statusStyle = approved
    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
    : rejected
      ? "bg-red-50 text-red-700 border-red-200"
      : "bg-amber-50 text-amber-700 border-amber-200";

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900">
      <Navbar />

      <main className="max-w-5xl mx-auto px-5 md:px-8 py-12 md:py-16">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-700 mb-8 transition"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        {/* RESULT HEADING */}
        <div className="mb-9">
          <p className="text-sm font-semibold text-blue-700 uppercase tracking-wider">
            Application Update
          </p>

          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mt-3">
            {approved
              ? "Your application has been approved."
              : rejected
                ? "Application decision"
                : "Application is pending."}
          </h1>

          <p className="text-slate-500 mt-3 leading-7">
            {application.message ||
              (approved
                ? "Congratulations! Your credit card application has been approved."
                : rejected
                  ? "Your application could not be approved at this time."
                  : "Your application is currently being processed.")}
          </p>
        </div>

        {/* APPLICATION DETAILS */}
        <section className="bg-white border border-slate-200 rounded-xl shadow-sm">

          <div className="p-6 md:p-8 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">
                Application Details
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Your application summary and current status.
              </p>
            </div>

            <span
              className={`inline-flex items-center gap-2 border px-4 py-2 rounded-full text-xs font-semibold w-fit ${statusStyle}`}
            >
              {approved ? (
                <CheckCircle size={15} />
              ) : rejected ? (
                <XCircle size={15} />
              ) : null}
              {application.status}
            </span>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-7">

              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">
                  Application ID
                </p>
                <p className="text-base font-semibold mt-2">
                  #{application.applicationId}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">
                  Application Status
                </p>
                <p className="text-base font-semibold mt-2">
                  {application.status}
                </p>
              </div>

              {approved && (
                <>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                      Card ID
                    </p>
                    <p className="text-base font-semibold mt-2">
                      #{application.cardId}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                      Card Tier
                    </p>
                    <p className="text-base font-semibold mt-2">
                      {application.cardTier}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                      Assigned Credit Limit
                    </p>
                    <p className="text-xl font-semibold text-blue-800 mt-2">
                      ₹{application.creditLimit?.toLocaleString("en-IN")}
                    </p>
                  </div>
                </>
              )}

            </div>

            {/* REJECTION DETAILS */}
            {rejected && application.rejectionReason && (
              <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-5">
                <div className="flex items-center gap-2 text-red-800">
                  <XCircle size={19} />
                  <h3 className="font-semibold text-sm">
                    Reason for rejection
                  </h3>
                </div>

                <p className="text-sm text-red-700 mt-3 leading-6">
                  {application.rejectionReason}
                </p>
              </div>
            )}

            {/* APPROVED CARD SECTION */}
            {approved && (
              <div className="mt-9 bg-slate-50 border border-slate-200 rounded-lg p-6">

                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 text-blue-800 p-3 rounded-lg">
                    <CreditCard size={23} />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Your virtual card is ready
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      One more step to complete activation.
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-6 mt-5">
                  Set a four-digit PIN to activate your virtual
                  credit card and view its status in your dashboard.
                </p>

                <Link
                  to={`/activate/${application.cardId}`}
                  className="inline-flex items-center justify-center gap-2 mt-6 bg-[#163B72] hover:bg-[#102F5D] text-white px-6 py-3 rounded-lg text-sm font-medium transition"
                >
                  Activate Card
                  <ArrowRight size={17} />
                </Link>

              </div>
            )}

            {/* SECURITY NOTE */}
            <div className="mt-8 pt-5 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck size={17} className="text-blue-700" />
              Your application information is processed securely.
            </div>

          </div>
        </section>

        <div className="mt-8 flex flex-wrap gap-5">
          <Link
            to="/"
            className="text-sm font-medium text-blue-800 hover:text-blue-600 transition"
          >
            Back to Home
          </Link>

          <Link
            to="/dashboard"
            className="text-sm font-medium text-blue-800 hover:text-blue-600 transition"
          >
            View Dashboard →
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}

export default ApplicationResult;
