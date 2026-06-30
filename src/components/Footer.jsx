
const Footer = () => {
  return (
    <footer className="bg-[#081F39] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand */}

          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C9912A] font-black text-[#0D2B4E]">
                GM
              </div>

              <h2 className="text-2xl font-bold">
                Gud<span className="text-[#C9912A]">Med</span>
              </h2>
            </div>

            <p className="mt-5 leading-7 text-slate-400">
              AI-powered discharge summaries for hospitals across the
              UAE and Middle East.
            </p>
          </div>

          {/* Product */}

          <div>
            <h4 className="mb-5 font-semibold text-white">
              Product
            </h4>

            <ul className="space-y-3 text-slate-400">
              <li>
                <a href="#how">How It Works</a>
              </li>

              <li>
                <a href="#compliance">Compliance</a>
              </li>

              <li>
                <a href="#integration">Integration</a>
              </li>

              <li>
                <a href="#roi">ROI</a>
              </li>
            </ul>
          </div>

          {/* Company */}

          <div>
            <h4 className="mb-5 font-semibold text-white">
              Company
            </h4>

            <ul className="space-y-3 text-slate-400">
              <li>About</li>
              <li>Careers</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* Social */}

          <div>
            <h4 className="mb-5 font-semibold text-white">
              Connect
            </h4>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-slate-500">
          © 2026 GudMed Technologies. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;