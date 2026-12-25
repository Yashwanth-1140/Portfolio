import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const EXACT_RESUME_TEXT = `YASHWANTH.G
+91 9962979794 | yashwanth220206@gmail.com | LinkedIn | GitHub

CAREER OVERVIEW
Full-Stack Developer with a strong interest in building reliable, user-friendly, and scalable web applications. Seeking a full-stack development role where I can apply my technical skills, contribute to meaningful projects, and bring value to the company through continuous learning and problem-solving.

EDUCATION
Agni College of Technology , B.E. Computer Science and Engineering , GPA : 7.8 , CGPA : 7.9 (2023 - 2027)
Grade X : Hindu Senior Secondary School | Percentage: 67% (2008 - 2021)
Grade XII : Anna Gem Science Park School | Percentage: 75% (2021 - 2023)

TECHNICAL SKILLS
- Programming Languages : Java, Python, C, C++, HTML, CSS, JavaScript, MySQL
- Tools : Visual Studio Code, Git, Unity, Flutter, Figma

WORK EXPERIENCE
OMKAR Staffing Solutions | Data Entry Operator (2023 (2 Months))
- Entered and updated data accurately in company databases and spreadsheets.
- Verified records and corrected errors to maintain data quality.
- Developed skills in Microsoft Excel, data management and documentation.

Digioptimized | Frontend Development Intern (2026 (1 Month))
- Designed and developed responsive user interfaces using HTML, CSS, and JavaScript.
- Worked on reusable UI components, cross-browser compatibility, and frontend debugging.
- Converted UI designs into functional web pages while following responsive design principles.
- Used Git/GitHub for version control and collaborated on assigned development tasks.

PROJECTS
SpendMate – Personal & Group Expense Management App | Jul 2026 – Present
Flutter, Dart, SQLite, Provider, Material 3, fl_chart
- Developing an offline-first app for tracking cash, UPI, and card expenses with category summaries and transaction history.
- Implemented spending charts, payment-method analysis, budget tracking, search, filters, and Indian currency formatting.
- Built Splitwise-style group expense features, including custom splits, balances, settlements, and payment suggestions.
- Designed a local SQLite database with CSV export, JSON backup, validation, and light/dark themes.

Smart Stack – ML-Assisted Stability Predictor | May 2026 – Jul 2026
Node.js, TensorFlow.js, Python, TensorFlow/Keras, NumPy, Firebase, Firestore
- Built a hybrid cargo stability engine using a TensorFlow.js MLP model with a physics-based fallback system.
- Generated 10,000+ synthetic packing datasets in Python using 30 normalized stability features, including center of gravity, support ratio, and overhang.
- Converted Keras models into optimized TensorFlow.js format, enabling low-latency inference under 10 ms.
- Integrated Firebase and Firestore to manage cargo designs, dispatch workflows, driver routes, and real-time status updates.

CERTIFICATES
- Java Basics – Programming Course (Hands-On) — SkillRack
- Data Structure – C – Course (Hands-On) — SkillRack`;

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const handleDownloadText = () => {
    const blob = new Blob([EXACT_RESUME_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Yashwanth_G_Resume.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="print-resume-root fixed inset-0 z-[75] flex items-start justify-center overflow-y-auto bg-black/75 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Resume viewer"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="my-4 w-full max-w-[794px] overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] shadow-2xl"
          >
            {/* Toolbar */}
            <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-secondary)]/95 px-5 py-3.5 backdrop-blur-md">
              <div>
                <h2 className="font-display text-base font-bold text-[var(--text)]">
                  Resume — {PROFILE.name}
                </h2>
                <p className="text-[11px] text-[var(--text-muted)]">
                  Exact original layout &amp; text. Click “Print / Save PDF” for a clean A4 copy.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadText}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 text-xs font-medium text-[var(--text)] hover:border-[var(--accent)]/50"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>.txt</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 text-xs font-semibold text-white hover:brightness-110"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)] hover:text-[var(--text)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Exact 1:1 Resume Sheet matching uploaded PDF */}
            <div
              className="print-resume-sheet bg-white px-7 py-8 text-[12px] leading-[1.48] text-black sm:px-11 sm:py-10"
              style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}
            >
              {/* Header */}
              <header className="text-center">
                <h1 className="text-[28px] font-extrabold tracking-tight text-black">
                  YASHWANTH.G
                </h1>
                <p className="mt-1 text-[11.5px] text-black">
                  +91 9962979794 |{' '}
                  <a href="mailto:yashwanth220206@gmail.com" className="text-black no-underline hover:underline">
                    yashwanth220206@gmail.com
                  </a>{' '}
                  |{' '}
                  {PROFILE.linkedinConfigured ? (
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-black underline"
                    >
                      LinkedIn
                    </a>
                  ) : (
                    <span className="underline">LinkedIn</span>
                  )}{' '}
                  |{' '}
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-black underline"
                  >
                    GitHub
                  </a>
                </p>
              </header>

              {/* CAREER OVERVIEW */}
              <section className="mt-4">
                <h3 className="border-b border-black pb-0.5 text-[11.5px] font-bold tracking-wide text-black uppercase">
                  Career Overview
                </h3>
                <p className="mt-1.5 text-[11.5px] leading-[1.48] text-black">
                  Full-Stack Developer with a strong interest in building reliable, user-friendly,
                  and scalable web applications. Seeking a full-stack development role where I can
                  apply my technical skills, contribute to meaningful projects, and bring value to
                  the company through continuous learning and problem-solving.
                </p>
              </section>

              {/* EDUCATION */}
              <section className="mt-4">
                <h3 className="border-b border-black pb-0.5 text-[11.5px] font-bold tracking-wide text-black uppercase">
                  Education
                </h3>
                <div className="mt-1.5 space-y-1 text-[11.5px]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p>
                      <strong>Agni College of Technology</strong> , B.E. Computer Science and
                      Engineering , <strong>GPA : 7.8</strong> , <strong>CGPA : 7.9</strong>
                    </p>
                    <span className="italic">2023 - 2027</span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="grid grid-cols-1 gap-x-8 sm:grid-cols-[auto_auto]">
                      <span>
                        <strong>Grade X</strong> : Hindu Senior Secondary School
                      </span>
                      <span>
                        <strong>Percentage:</strong> 67%
                      </span>
                    </p>
                    <span className="italic">2008 - 2021</span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="grid grid-cols-1 gap-x-8 sm:grid-cols-[auto_auto]">
                      <span>
                        <strong>Grade XII</strong> : Anna Gem Science Park School
                      </span>
                      <span>
                        <strong>Percentage:</strong> 75%
                      </span>
                    </p>
                    <span className="italic">2021 - 2023</span>
                  </div>
                </div>
              </section>

              {/* TECHNICAL SKILLS */}
              <section className="mt-4">
                <h3 className="border-b border-black pb-0.5 text-[11.5px] font-bold tracking-wide text-black uppercase">
                  Technical Skills
                </h3>
                <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-[11.5px]">
                  <li>
                    <strong>Programming Languages :</strong> Java, Python, C, C++, HTML, CSS,
                    JavaScript, MySQL
                  </li>
                  <li>
                    <strong>Tools :</strong> Visual Studio Code, Git, Unity, Flutter, Figma
                  </li>
                </ul>
              </section>

              {/* WORK EXPERIENCE */}
              <section className="mt-4">
                <h3 className="border-b border-black pb-0.5 text-[11.5px] font-bold tracking-wide text-black uppercase">
                  Work Experience
                </h3>
                <div className="mt-1.5 space-y-2.5 text-[11.5px]">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p>
                        <strong>OMKAR Staffing Solutions</strong> | Data Entry Operator
                      </p>
                      <span className="italic">2023 (2 Months)</span>
                    </div>
                    <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
                      <li>Entered and updated data accurately in company databases and spreadsheets.</li>
                      <li>Verified records and corrected errors to maintain data quality.</li>
                      <li>Developed skills in Microsoft Excel, data management and documentation.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p>
                        <strong>Digioptimized</strong> | Frontend Development Intern
                      </p>
                      <span className="italic">2026 (1 Month)</span>
                    </div>
                    <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
                      <li>Designed and developed responsive user interfaces using HTML, CSS, and JavaScript.</li>
                      <li>Worked on reusable UI components, cross-browser compatibility, and frontend debugging.</li>
                      <li>Converted UI designs into functional web pages while following responsive design principles.</li>
                      <li>Used Git/GitHub for version control and collaborated on assigned development tasks.</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* PROJECTS */}
              <section className="mt-4">
                <h3 className="border-b border-black pb-0.5 text-[11.5px] font-bold tracking-wide text-black uppercase">
                  Projects
                </h3>
                <div className="mt-1.5 space-y-3 text-[11.5px]">
                  <div>
                    <p>
                      <strong>SpendMate</strong> – Personal &amp; Group Expense Management App | Jul
                      2026 – Present
                    </p>
                    <p className="text-black">Flutter, Dart, SQLite, Provider, Material 3, fl_chart</p>
                    <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
                      <li>
                        Developing an offline-first app for tracking cash, UPI, and card expenses
                        with category summaries and transaction history.
                      </li>
                      <li>
                        Implemented spending charts, payment-method analysis, budget tracking,
                        search, filters, and Indian currency formatting.
                      </li>
                      <li>
                        Built Splitwise-style group expense features, including custom splits,
                        balances, settlements, and payment suggestions.
                      </li>
                      <li>
                        Designed a local SQLite database with CSV export, JSON backup, validation,
                        and light/dark themes.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p>
                      <strong>Smart Stack</strong> – ML-Assisted Stability Predictor | May 2026 –
                      Jul 2026
                    </p>
                    <p className="text-black">
                      Node.js, TensorFlow.js, Python, TensorFlow/Keras, NumPy, Firebase, Firestore
                    </p>
                    <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
                      <li>
                        Built a hybrid cargo stability engine using a TensorFlow.js MLP model with a
                        physics-based fallback system.
                      </li>
                      <li>
                        Generated 10,000+ synthetic packing datasets in Python using 30 normalized
                        stability features, including center of gravity, support ratio, and overhang.
                      </li>
                      <li>
                        Converted Keras models into optimized TensorFlow.js format, enabling
                        low-latency inference under 10 ms.
                      </li>
                      <li>
                        Integrated Firebase and Firestore to manage cargo designs, dispatch
                        workflows, driver routes, and real-time status updates.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* CERTIFICATES */}
              <section className="mt-4">
                <h3 className="border-b border-black pb-0.5 text-[11.5px] font-bold tracking-wide text-black uppercase">
                  Certificates
                </h3>
                <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-[11.5px]">
                  <li>Java Basics – Programming Course (Hands-On) — SkillRack</li>
                  <li>Data Structure – C – Course (Hands-On) — SkillRack</li>
                </ul>
              </section>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
