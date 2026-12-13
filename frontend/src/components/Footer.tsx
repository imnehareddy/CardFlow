
import { CreditCard } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#07152e] text-gray-400 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">

        <div className="flex items-center gap-2 text-white">
          <CreditCard className="text-blue-400" />
          <span className="text-xl font-bold">
            Card<span className="text-blue-400">Flow</span>
          </span>
        </div>

        <p className="text-sm text-center">
          Smart Credit. Instant Decisions. Secure Banking.
        </p>

        <p className="text-sm">
          © 2026 CardFlow. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;
