
import { Link } from "react-router-dom";
import { ArrowRight, CreditCard } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { isAuthenticated } from "../services/authService";

function Home() {
  const loggedIn = isAuthenticated();
  const applyPath = loggedIn ? "/apply" : "/login";

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      {/* HERO SECTION */}
      <section className="border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-sm font-semibold text-blue-700 uppercase tracking-wider">
                Welcome to CardFlow
              </p>

              <h1 className="text-4xl md:text-5xl font-semibold leading-tight tracking-tight mt-5 max-w-xl">
                Credit cards, without the complicated process.
              </h1>

              <p className="text-slate-600 text-base leading-7 mt-6 max-w-lg">
                Apply for a credit card online, receive an eligibility
                decision, and activate your virtual card. Everything
                you need, in one straightforward platform.
              </p>

              <div className="flex flex-wrap items-center gap-5 mt-8">
                <Link
                  to={applyPath}
                  className="inline-flex items-center gap-2 bg-[#163B72] hover:bg-[#102F5D] text-white px-6 py-3 rounded-md text-sm font-medium transition"
                >
                  Start an application
                  <ArrowRight size={17} />
                </Link>

                <a
                  href="#how-it-works"
                  className="text-sm font-medium text-slate-700 hover:text-blue-700 transition"
                >
                  How it works
                </a>
              </div>

              <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-500">
                <span>Simple application</span>
                <span>Automated evaluation</span>
                <span>Virtual card activation</span>
              </div>
            </div>

            {/* CARD PREVIEW */}
            <div className="md:pl-8">
              <div className="max-w-sm mx-auto md:ml-auto md:mr-0">
                <div className="bg-[#173B70] text-white rounded-xl p-7 shadow-md aspect-[1.6/1] flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs tracking-[0.18em] text-blue-100">
                        CARDFLOW
                      </p>
                      <p className="text-xl font-semibold mt-2">
                        PREMIUM
                      </p>
                    </div>

                    <CreditCard size={27} className="text-blue-100" />
                  </div>

                  <div>
                    <div className="w-10 h-7 rounded bg-[#D7C78D] mb-5" />
                    <p className="text-xs tracking-widest text-blue-100">
                      VIRTUAL CREDIT CARD
                    </p>
                    <div className="flex justify-between mt-4 text-xs">
                      <span>CARDHOLDER</span>
                      <span>CARDFLOW</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-l-2 border-blue-700 pl-4 py-1">
                  <p className="text-sm font-medium text-slate-800">
                    Your application, made simpler.
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    Apply online and check your eligibility.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700 uppercase tracking-wider">
              About the platform
            </p>

            <h2 className="text-3xl font-semibold tracking-tight mt-3">
              A more straightforward way to apply.
            </h2>

            <p className="text-slate-600 leading-7 mt-4">
              CardFlow simplifies the credit card application journey.
              Applicants can submit their details, get an automated
              eligibility result, and activate their virtual card
              without navigating multiple processes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10 mt-12">
            <div className="border-t border-slate-300 pt-5">
              <p className="text-sm text-blue-700 font-semibold">01</p>
              <h3 className="text-lg font-semibold mt-3">
                Easy application
              </h3>
              <p className="text-sm text-slate-600 leading-6 mt-2">
                Enter your personal and financial information
                through a simple online form.
              </p>
            </div>

            <div className="border-t border-slate-300 pt-5">
              <p className="text-sm text-blue-700 font-semibold">02</p>
              <h3 className="text-lg font-semibold mt-3">
                Quick evaluation
              </h3>
              <p className="text-sm text-slate-600 leading-6 mt-2">
                The application is checked against predefined
                eligibility requirements.
              </p>
            </div>

            <div className="border-t border-slate-300 pt-5">
              <p className="text-sm text-blue-700 font-semibold">03</p>
              <h3 className="text-lg font-semibold mt-3">
                Virtual card
              </h3>
              <p className="text-sm text-slate-600 leading-6 mt-2">
                Approved applicants can set a PIN and activate
                their virtual credit card.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="bg-slate-50 border-y border-slate-200 py-16 md:py-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-blue-700 uppercase tracking-wider">
              Getting started
            </p>

            <h2 className="text-3xl font-semibold tracking-tight mt-3">
              Three steps to get started.
            </h2>

            <p className="text-slate-600 mt-4 leading-7">
              Follow the application process from submission
              to virtual card activation.
            </p>
          </div>

          <div className="mt-10 max-w-3xl">
            <div className="flex gap-5 py-6 border-b border-slate-200">
              <span className="text-blue-700 font-semibold text-sm">01</span>
              <div>
                <h3 className="font-semibold">
                  Submit your application
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-6">
                  Fill in your details and submit the application
                  for evaluation.
                </p>
              </div>
            </div>

            <div className="flex gap-5 py-6 border-b border-slate-200">
              <span className="text-blue-700 font-semibold text-sm">02</span>
              <div>
                <h3 className="font-semibold">
                  Check your application result
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-6">
                  View the approval or rejection decision along
                  with the relevant application details.
                </p>
              </div>
            </div>

            <div className="flex gap-5 py-6 border-b border-slate-200">
              <span className="text-blue-700 font-semibold text-sm">03</span>
              <div>
                <h3 className="font-semibold">
                  Activate your virtual card
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-6">
                  If approved, create a four-digit PIN to
                  complete card activation.
                </p>
              </div>
            </div>
          </div>

          <Link
            to={applyPath}
            className="inline-flex items-center gap-2 mt-9 text-blue-800 font-semibold text-sm hover:text-blue-600 transition"
          >
            Start your application
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* FINAL SECTION */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-7">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
                Ready to get started?
              </h2>
              <p className="text-slate-600 mt-3 text-sm">
                Submit your details and begin your CardFlow application.
              </p>
            </div>

            <Link
              to={applyPath}
              className="inline-flex items-center justify-center gap-2 bg-[#163B72] hover:bg-[#102F5D] text-white px-6 py-3 rounded-md text-sm font-medium transition"
            >
              Apply for a Card
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
