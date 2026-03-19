import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

const year = new Date().getFullYear();
const hostname =
  typeof window !== "undefined"
    ? encodeURIComponent(window.location.hostname)
    : "";

export default function Footer({
  onNavigate,
}: { onNavigate?: (p: string) => void }) {
  return (
    <footer className="bg-navy text-white mt-8">
      <div className="max-w-[1200px] mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img
                src="/assets/uploads/20260208_103254-1.png"
                alt="MediaCheck24 Logo"
                className="h-10 w-10 object-contain rounded-full"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              <div>
                <div className="text-lg font-black">
                  <span className="text-blue-300">मीडिया</span>
                  <span className="text-red-400">चेक24</span>
                </div>
                <div className="text-xs text-white/50">हिंदी समाचार पोर्टल</div>
              </div>
            </div>
            <p className="text-white/60 text-xs leading-relaxed">
              भारत की सबसे विश्वसनीय हिंदी समाचार वेबसाइट। ताज़ा खबरें, विश्लेषण और विशेष
              रिपोर्ट।
            </p>
          </div>

          <div>
            <h3 className="font-black text-sm mb-4 uppercase tracking-wider text-white/80">
              त्वरित लिंक
            </h3>
            <ul className="space-y-2">
              {[
                "हमारे बारे में",
                "संपर्क करें",
                "करियर",
                "गोपनीयता पॉलिसी",
                "विज्ञापन",
              ].map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => onNavigate?.("/")}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-black text-sm mb-4 uppercase tracking-wider text-white/80">
              सोशल मीडिया
            </h3>
            <div className="flex gap-3">
              {[
                {
                  Icon: SiFacebook,
                  label: "Facebook",
                  color: "hover:bg-blue-600",
                },
                { Icon: SiX, label: "Twitter/X", color: "hover:bg-gray-700" },
                {
                  Icon: SiInstagram,
                  label: "Instagram",
                  color: "hover:bg-pink-600",
                },
                {
                  Icon: SiYoutube,
                  label: "YouTube",
                  color: "hover:bg-red-600",
                },
              ].map(({ Icon, label, color }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  className={`w-9 h-9 rounded-full bg-white/10 flex items-center justify-center transition-colors ${color}`}
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
            <div className="mt-4">
              <p className="text-white/50 text-xs">📧 news@mediacheck24.in</p>
              <p className="text-white/50 text-xs mt-1">📞 +91 11 4567 8900</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/40 text-xs">
            © {year} MediaCheck24. सर्वाधिकार सुरक्षित।
          </p>
          <p className="text-white/40 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              className="underline hover:text-white/70"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
