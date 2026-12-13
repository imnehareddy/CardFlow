
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { activateCard } from "../services/cardService";
import {
  ShieldCheck,
  LockKeyhole,
  CreditCard,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

function ActivateCard() {
  const { cardId } = useParams();
  const navigate = useNavigate();

  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleActivate = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!/^\d{4}$/.test(pin)) {
      setError("PIN must contain exactly 4 digits.");
      return;
    }

    if (pin !== confirmPin) {
      setError("PIN and Confirm PIN do not match.");
      return;
    }

    if (!cardId) {
      setError("Card ID is missing.");
      return;
    }

    try {
      setLoading(true);

      const response = await activateCard(cardId, { pin });

      setSuccess(response.message || "Card activated successfully!");
      setPin("");
      setConfirmPin("");
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
        "Unable to activate card. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-5xl mx-auto px-5 py-14">
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Left Section */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-4 py-2 rounded-full text-sm font-semibold">
              <ShieldCheck size={18} />
              Secure Card Activation
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mt-6">
              Activate Your Virtual Card
            </h1>

            <p className="text-gray-600 mt-4 leading-7">
              Your application has been approved. Set a secure 4-digit PIN
              to activate your virtual credit card.
            </p>

            <div className="mt-8 bg-gradient-to-br from-blue-950 to-blue-700 rounded-2xl p-7 text-white shadow-xl">
              <div className="flex justify-between items-center">
                <CreditCard size={30} />
                <span className="text-sm font-semibold tracking-widest">
                  CARDFLOW
                </span>
              </div>

              <p className="mt-12 text-blue-200 text-sm">
                VIRTUAL CREDIT CARD
              </p>

              <p className="text-xl font-semibold tracking-wider mt-2">
                CARD ID: {cardId}
              </p>

              <div className="mt-8 flex justify-between items-end">
                <div>
                  <p className="text-blue-200 text-xs">STATUS</p>
                  <p className="font-semibold">READY FOR ACTIVATION</p>
                </div>
                <ShieldCheck size={32} />
              </div>
            </div>

            <div className="mt-6 flex gap-3 text-sm text-gray-500">
              <LockKeyhole size={20} className="text-blue-900 shrink-0" />
              Your PIN is securely processed and protected.
            </div>
          </div>

          {/* Right Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Set Your PIN
            </h2>

            <p className="text-gray-500 text-sm mt-2 mb-7">
              Enter a new 4-digit PIN and confirm it.
            </p>

            <form onSubmit={handleActivate} className="space-y-5">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Enter 4-Digit PIN
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  autoComplete="new-password"
                  value={pin}
                  onChange={(e) =>
                    setPin(e.target.value.replace(/\D/g, "").slice(0, 4))
                  }
                  placeholder="Enter PIN"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm 4-Digit PIN
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  autoComplete="new-password"
                  value={confirmPin}
                  onChange={(e) =>
                    setConfirmPin(
                      e.target.value.replace(/\D/g, "").slice(0, 4)
                    )
                  }
                  placeholder="Confirm PIN"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 bg-red-50 text-red-700 p-3 rounded-lg text-sm">
                  <AlertCircle size={18} />
                  {error}
                </div>
              )}

              {success && (
                <div className="flex items-center gap-2 bg-green-50 text-green-700 p-3 rounded-lg text-sm">
                  <CheckCircle size={18} />
                  {success}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-950 hover:bg-blue-800 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition"
              >
                {loading ? "Activating..." : "Activate My Card"}
              </button>
            </form>

            {success && (
              <button
                onClick={() => navigate("/dashboard")}
                className="w-full mt-4 border border-blue-900 text-blue-900 font-semibold py-3 rounded-xl hover:bg-blue-50"
              >
                Go to Dashboard
              </button>
            )}

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ActivateCard;
