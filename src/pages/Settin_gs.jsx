import { Settings, Hammer, ChevronLeft } from "lucide-react"; // Assicurati di installare lucide-react

const Settin_gs = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      {/* Main Container */}
      <div className="max-w-md w-full rounded-3xl shadow-xl p-10 border border-slate-100">
        {/* Animated Icon Section */}
        <div className="relative flex justify-center mb-8">
          <div className="absolute inset-0 bg-blue-100 rounded-full blur-2xl opacity-50 animate-pulse"></div>
          <div className="relative bg-blue-600 p-4 rounded-2xl shadow-lg">
            <Settings
              className="w-12 h-12 text-white animate-spin"
              style={{ animationDuration: "3s" }}
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-amber-400 p-2 rounded-lg shadow-md">
            <Hammer className="w-5 h-5 text-amber-900" />
          </div>
        </div>

        {/* Text Content */}
        <h1 className="text-2xl font-bold text-slate-800 mb-4">
          Settings Coming Soon
        </h1>

        <p className="text-slate-600 mb-8 leading-relaxed">
          We are focusing all our energy on completing the core features of the
          app.
          <span className="block mt-2 font-medium text-blue-600">
            This section will be available as soon as version 1.0 is ready!
          </span>
        </p>

        {/* Symbolic Progress Bar */}
        <div className="w-full bg-slate-100 h-2 rounded-full mb-8 overflow-hidden">
          <div className="bg-blue-600 h-full w-3/4 rounded-full animate-pulse"></div>
        </div>

        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="flex items-center justify-center w-full gap-2 py-3 px-6 bg-slate-800 hover:bg-slate-900 text-white rounded-xl transition-all duration-200 font-medium"
        >
          <ChevronLeft size={18} />
          Back to Dashboard
        </button>
      </div>

      {/* Footer / Status */}
      <p className="mt-8 text-slate-400 text-sm">
        Development Status:{" "}
        <span className="font-semibold text-slate-500">In Progress 🚀</span>
      </p>
    </div>
  );
};

export default Settin_gs;
