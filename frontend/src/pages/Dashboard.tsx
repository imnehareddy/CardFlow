
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  CreditCard,
  Users,
  CheckCircle,
  XCircle,
  RefreshCw,
  Wallet,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { getToken, getCurrentUser } from "../services/authService";

interface Application {
  applicationId: number;
  applicantName: string;
  email: string;
  annualIncome: number;
  creditScore: number;
  status: string;
  rejectionReason: string | null;
  createdAt: string;
}

interface VirtualCard {
  cardId: number;
  maskedCardNumber: string;
  cardTier: string;
  creditLimit: number;
  active: boolean;
  applicationId: number;
  applicantName: string;
}

function Dashboard() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [cards, setCards] = useState<VirtualCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = getCurrentUser();

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const token = getToken();

      if (!token) {
        setError("Please log in to view your dashboard.");
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const [applicationResponse, cardResponse] = await Promise.all([
        axios.get(
          "http://localhost:8081/api/applications/my",
          config
        ),
        axios.get(
          "http://localhost:8081/api/cards/my",
          config
        ),
      ]);

      setApplications(applicationResponse.data);
      setCards(cardResponse.data);

    } catch (err) {
      console.error("Dashboard error:", err);
      setError("Unable to load dashboard data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const approved = applications.filter(
    (app) => app.status === "APPROVED"
  ).length;

  const rejected = applications.filter(
    (app) => app.status === "REJECTED"
  ).length;

  const pending = applications.filter(
    (app) => app.status === "PENDING"
  ).length;

  const activeCards = cards.filter((card) => card.active).length;
  const inactiveCards = cards.length - activeCards;

  const stats = [
    {
      title: "Total Applications",
      value: applications.length,
      icon: Users,
      note: "Your applications",
    },
    {
      title: "Approved",
      value: approved,
      icon: CheckCircle,
      note: "Successfully approved",
    },
    {
      title: "Rejected",
      value: rejected,
      icon: XCircle,
      note: "Not eligible",
    },
    {
      title: "Virtual Cards",
      value: cards.length,
      icon: CreditCard,
      note: "Your generated cards",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center">
        <div className="text-center">
          <RefreshCw
            className="animate-spin mx-auto text-blue-800"
            size={32}
          />
          <p className="mt-4 text-sm text-slate-500">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900">

      {/* Header */}
      <header className="bg-[#102B50] text-white">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">

            <div>
              <Link
                to="/"
                className="text-sm text-blue-200 hover:text-white transition"
              >
                CardFlow / Home
              </Link>

              <h1 className="text-3xl font-semibold mt-3">
                Welcome, {user?.fullName || "User"}
              </h1>

              <p className="text-sm text-blue-100 mt-2">
                Monitor your applications and manage your virtual cards.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="border border-blue-300/40 hover:bg-white/10 px-4 py-2.5 rounded-lg text-sm font-medium transition"
              >
                Back to Home
              </Link>

              <button
                onClick={fetchDashboardData}
                className="flex items-center gap-2 bg-white text-[#102B50] hover:bg-blue-50 px-4 py-2.5 rounded-lg text-sm font-semibold transition"
              >
                <RefreshCw size={16} />
                Refresh
              </button>
            </div>

          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 md:px-8 py-9">

        {/* Error */}
        {error && (
          <div className="mb-7 bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm">{error}</p>
            <button
              onClick={fetchDashboardData}
              className="text-sm font-semibold underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Section Heading */}
        <div className="flex items-end justify-between mb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Overview
            </p>
            <h2 className="text-xl font-semibold mt-1">
              Your Application Summary
            </h2>
          </div>

          <p className="hidden sm:block text-sm text-slate-500">
            Your personal CardFlow data
          </p>
        </div>

        {/* Main Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      {stat.title}
                    </p>

                    <h3 className="text-3xl font-semibold text-[#102B50] mt-3">
                      {stat.value}
                    </h3>
                  </div>

                  <div className="bg-[#EEF3FA] text-[#163B72] p-3 rounded-lg">
                    <Icon size={22} />
                  </div>
                </div>

                <p className="text-xs text-slate-400 mt-4">
                  {stat.note}
                </p>
              </div>
            );
          })}
        </div>

        {/* Operational Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">

          <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Pending Applications
              </p>
              <p className="text-2xl font-semibold mt-2">{pending}</p>
              <p className="text-xs text-slate-400 mt-1">
                Awaiting a decision
              </p>
            </div>
            <div className="bg-amber-50 text-amber-700 p-3 rounded-lg">
              <Clock size={23} />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Active Cards
              </p>
              <p className="text-2xl font-semibold mt-2">{activeCards}</p>
              <p className="text-xs text-slate-400 mt-1">
                Successfully activated
              </p>
            </div>
            <div className="bg-emerald-50 text-emerald-700 p-3 rounded-lg">
              <Wallet size={23} />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Inactive Cards
              </p>
              <p className="text-2xl font-semibold mt-2">{inactiveCards}</p>
              <p className="text-xs text-slate-400 mt-1">
                Waiting for activation
              </p>
            </div>
            <div className="bg-blue-50 text-blue-800 p-3 rounded-lg">
              <CreditCard size={23} />
            </div>
          </div>

        </div>

        {/* Virtual Cards */}
        <section className="bg-white border border-slate-200 rounded-xl mb-9 overflow-hidden">

          <div className="px-5 md:px-6 py-5 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                My Virtual Cards
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Your issued credit cards
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck size={16} className="text-blue-700" />
              Secure card records
            </div>
          </div>

          {cards.length === 0 ? (
            <div className="py-12 text-center">
              <CreditCard className="mx-auto text-slate-300" size={35} />
              <p className="text-sm text-slate-500 mt-3">
                No virtual cards available.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Card ID</th>
                    <th className="px-5 py-4 font-semibold">Applicant</th>
                    <th className="px-5 py-4 font-semibold">Card Number</th>
                    <th className="px-5 py-4 font-semibold">Tier</th>
                    <th className="px-5 py-4 font-semibold">Credit Limit</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                    <th className="px-5 py-4 font-semibold">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {cards.map((card) => (
                    <tr
                      key={card.cardId}
                      className="hover:bg-slate-50/70 transition"
                    >
                      <td className="px-5 py-4 text-sm font-semibold text-[#163B72]">
                        #{card.cardId}
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-slate-800">
                        {card.applicantName}
                      </td>

                      <td className="px-5 py-4 font-mono text-sm text-slate-500 whitespace-nowrap">
                        {card.maskedCardNumber}
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex bg-blue-50 text-blue-800 border border-blue-100 px-3 py-1 rounded-md text-xs font-semibold">
                          {card.cardTier}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-slate-800 whitespace-nowrap">
                        ₹{Number(card.creditLimit).toLocaleString("en-IN")}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                            card.active
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            card.active ? "bg-emerald-600" : "bg-amber-500"
                          }`} />
                          {card.active ? "ACTIVE" : "INACTIVE"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        {!card.active && (
                          <Link
                            to={`/activate/${card.cardId}`}
                            className="text-sm font-semibold text-blue-700 hover:underline"
                          >
                            Activate
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Recent Applications */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">

          <div className="px-5 md:px-6 py-5 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                My Applications
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Your recent credit card applications
              </p>
            </div>

            <span className="text-xs text-slate-400">
              {applications.length} records
            </span>
          </div>

          {applications.length === 0 ? (
            <div className="py-12 text-center">
              <Users className="mx-auto text-slate-300" size={35} />
              <p className="text-sm text-slate-500 mt-3">
                No applications available.
              </p>

              <Link
                to="/apply"
                className="inline-block mt-4 bg-[#102B50] hover:bg-[#163B72] text-white px-5 py-2.5 rounded-lg text-sm font-medium"
              >
                Apply for a Card
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Application ID</th>
                    <th className="px-5 py-4 font-semibold">Applicant</th>
                    <th className="px-5 py-4 font-semibold">Email</th>
                    <th className="px-5 py-4 font-semibold">Credit Score</th>
                    <th className="px-5 py-4 font-semibold">Income</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {[...applications].reverse().map((app) => (
                    <tr
                      key={app.applicationId}
                      className="hover:bg-slate-50/70 transition"
                    >
                      <td className="px-5 py-4 text-sm font-semibold text-[#163B72]">
                        #{app.applicationId}
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-slate-800">
                        {app.applicantName}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-500">
                        {app.email}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-700">
                        {app.creditScore}
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-slate-700 whitespace-nowrap">
                        ₹{Number(app.annualIncome).toLocaleString("en-IN")}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                            app.status === "APPROVED"
                              ? "bg-emerald-50 text-emerald-700"
                              : app.status === "REJECTED"
                                ? "bg-red-50 text-red-700"
                                : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {app.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-9 pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
          <p>© 2026 CardFlow. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <ShieldCheck size={14} />
            Secure Credit Card Management
          </p>
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
