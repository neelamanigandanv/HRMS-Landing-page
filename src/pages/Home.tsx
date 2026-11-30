import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import SEO from "../components/layout/SEO";
import Logo from "../components/ui/Logo";
import Button from "../components/ui/Button";
import CtaButtonGroup from "../components/ui/CtaButtonGroup";
import SectionHeading from "../components/ui/SectionHeading";
import Icon, { IconName } from "../components/ui/Icon";
import CustomSelect from "../components/ui/CustomSelect";
import PhoneInput from "../components/common/PhoneInput";
import { useDemoModal } from "../context/DemoModalContext";
import { useCurrency } from "../context/CurrencyContext";
import { useVisitorCountry } from "../context/VisitorCountryContext";
import { submitEnquiry } from "../services/enquiryService";
import { buildFAQSchema } from "../lib/schema";
import FooterCTA from "../components/common/FooterCTA";
import MobileAppPromoSection from "../components/home/MobileAppPromoSection";
import "../components/home/CorporateHero.css";

export function DemoForm({ compact = false }: { compact?: boolean }) {
  const { nameExamples } = useVisitorCountry();
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    employees: "",
  });
  const [errors, setErrors] = useState<{ [K in keyof typeof formData]?: string }>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (field: keyof typeof formData, value: string): string => {
    const trimmed = value.trim();
    switch (field) {
      case "name":
        if (!trimmed) return "Name is required";
        if (trimmed.length < 2) return "Enter your full name";
        if (!/^[\p{L}\p{M}\s.'’-]+$/u.test(trimmed)) return "Enter a valid name";
        return "";
      case "email":
        if (!trimmed) return "Work email is required";
        if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(trimmed)) return "Enter a valid email address";
        return "";
      case "phone": {
        const digits = trimmed.replace(/\D/g, "");
        if (!digits) return "Phone number is required";
        if (digits.length < 10) return "Min 10 digits required";
        return "";
      }
      case "employees":
        if (!value) return "Please select team size";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (submitAttempted) {
      const err = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleBlur = (field: keyof typeof formData) => {
    if (submitAttempted) {
      const err = validateField(field, formData[field]);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);

    const newErrors: { [K in keyof typeof formData]?: string } = {};
    (Object.keys(formData) as (keyof typeof formData)[]).forEach((field) => {
      const err = validateField(field, formData[field]);
      if (err) newErrors[field] = err;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitEnquiry({
        form_type: "request_demo",
        name: formData.name.trim(),
        work_email: formData.email.trim(),
        email: formData.email.trim(),
        phone_number: formData.phone.trim(),
        phone: formData.phone.trim(),
        company_name: "Prospect Company",
        team_size: formData.employees,
        primary_area_of_interest: "Full Platform Walkthrough",
        additional_notes: "Demo requested via Home inline form",
        nature_of_enquiry: "SCHEDULE_LIVE_DEMO",
        notes: "Demo requested via Home inline form",
        source_page: "/",
      });
      setIsSubmitting(false);
      setSent(true);
    } catch (err: any) {
      setIsSubmitting(false);
      setSubmitError(err?.message || "Failed to submit demo request.");
    }
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", phone: "", employees: "" });
    setErrors({});
    setSubmitAttempted(false);
    setSubmitError(null);
    setSent(false);
  };

  if (sent) {
    return (
      <div className={`demo-form ${compact ? "compact" : ""}`} style={{ padding: 0, overflow: "hidden" }}>
        <div className="demo-success-top-ribbon" />
        <div className="demo-success-content" style={{ padding: compact ? "22px 18px" : "28px 24px" }}>
          <div className="demo-success-illustration-wrap">
            <svg
              width="100"
              height="90"
              viewBox="0 0 140 125"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="demo-success-illustration"
              aria-hidden="true"
            >
              <circle cx="24" cy="38" r="3" fill="#C6F36B" opacity="0.85" />
              <circle cx="116" cy="32" r="3.5" stroke="#004B49" strokeWidth="1.5" fill="none" opacity="0.7" />
              <circle cx="92" cy="16" r="2.5" fill="#0d9488" opacity="0.75" />
              <rect x="24" y="22" width="7" height="3" rx="1.5" transform="rotate(-30 24 22)" fill="#0d9488" opacity="0.8" />
              <rect x="110" y="20" width="8" height="3.5" rx="1.5" transform="rotate(25 110 20)" fill="#004B49" opacity="0.7" />
              <rect x="38" y="30" width="60" height="74" rx="8" fill="rgba(0, 75, 73, 0.08)" />
              <rect x="36" y="26" width="60" height="74" rx="7" fill="#ffffff" stroke="#004B49" strokeWidth="3" />
              <rect x="52" y="20" width="28" height="12" rx="4" fill="#004B49" stroke="#004B49" strokeWidth="2.5" />
              <circle cx="66" cy="25" r="2.5" fill="#ffffff" />
              <path d="M48 62L58 72L82 48" stroke="#0d9488" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <g filter="url(#shieldShadowHome)">
                <path d="M90 62C90 62 99 59 108 62C108 77 99 87 90 92C81 87 72 77 72 62C81 59 90 62 90 62Z" fill="url(#shieldGradHome)" stroke="#ffffff" strokeWidth="2.5" />
                <path d="M84 76L88 80L96 71" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              <defs>
                <linearGradient id="shieldGradHome" x1="72" y1="62" x2="108" y2="92" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0d9488" />
                  <stop offset="100%" stopColor="#065f46" />
                </linearGradient>
                <filter id="shieldShadowHome" x="68" y="60" width="44" height="40" filterUnits="userSpaceOnUse">
                  <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#065f46" floodOpacity="0.3" />
                </filter>
              </defs>
            </svg>
          </div>
          <h3 className="demo-success-title" style={{ fontSize: "20px" }}>Thank You for Your Interest!</h3>
          <p className="demo-success-desc" style={{ fontSize: "13.5px" }}>
            We&apos;ve received your request for <strong>Zentilos HRMS</strong>. Our product specialist will call you at{" "}
            <strong>{formData.phone}</strong> (or email at <strong>{formData.email}</strong>) within <strong>2 business hours</strong> for your personalized walkthrough.
          </p>
          <div className="demo-success-perks-box" style={{ padding: "10px 14px", gap: "6px" }}>
            <div className="demo-success-perk-item" style={{ fontSize: "12px" }}>
              <span className="perk-check-icon" style={{ width: "18px", height: "18px" }}>
                <Icon name="check" size={11} />
              </span>
              <span>30-minute tailored walkthrough</span>
            </div>
            <div className="demo-success-perk-item" style={{ fontSize: "12px" }}>
              <span className="perk-check-icon" style={{ width: "18px", height: "18px" }}>
                <Icon name="check" size={11} />
              </span>
              <span>Multi-branch &amp; compliance walkthrough</span>
            </div>
            <div className="demo-success-perk-item" style={{ fontSize: "12px" }}>
              <span className="perk-check-icon" style={{ width: "18px", height: "18px" }}>
                <Icon name="check" size={11} />
              </span>
              <span>No credit card required • 100% free</span>
            </div>
          </div>
          <button type="button" className="demo-success-btn-done" style={{ width: "100%", height: "42px", marginTop: "6px" }} onClick={handleReset}>
            Book another demo
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className={`demo-form ${compact ? "compact" : ""} ${isSubmitting ? "form-submitting" : ""}`}
      onSubmit={handleSubmit}
      noValidate
    >
      {!compact && (
        <div className="form-title">
          <span>
            <Icon name="sparkle" size={18} />
          </span>
          <div>
            <strong>See Zentilos in action</strong>
            <small>Get a personalised 30-min walkthrough</small>
          </div>
        </div>
      )}
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            className={submitAttempted && errors.name ? "has-error" : ""}
            placeholder={nameExamples.fullName}
            aria-invalid={Boolean(submitAttempted && errors.name)}
          />
          {submitAttempted && errors.name && (
            <span className="field-error">
              <Icon name="x" size={11} /> {errors.name}
            </span>
          )}
        </label>
        <label>
          <span>Work email</span>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            className={submitAttempted && errors.email ? "has-error" : ""}
            placeholder="you@company.com"
            aria-invalid={Boolean(submitAttempted && errors.email)}
          />
          {submitAttempted && errors.email && (
            <span className="field-error">
              <Icon name="x" size={11} /> {errors.email}
            </span>
          )}
        </label>
        <label>
          <span>Phone</span>
          <PhoneInput
            id="home-hero-phone"
            name="phone"
            value={formData.phone}
            onChange={(fullNumber) => handleChange("phone", fullNumber)}
            onBlur={() => handleBlur("phone")}
            hasError={Boolean(submitAttempted && errors.phone)}
            required
          />
          {submitAttempted && errors.phone && (
            <span className="field-error">
              <Icon name="x" size={11} /> {errors.phone}
            </span>
          )}
        </label>
        <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
          <label htmlFor="home-hero-employees" style={{ fontSize: "11px", fontWeight: "700", color: "#4b495b", margin: 0 }}>
            Employees *
          </label>
          <CustomSelect
            id="home-hero-employees"
            options={[
              { value: "1-50", label: "1 – 50", desc: "Startups & agile teams" },
              { value: "51-200", label: "51 – 200", desc: "Growing companies" },
              { value: "201-500", label: "201 – 500", desc: "Medium enterprises" },
              { value: "500+", label: "500+", desc: "Large enterprises" },
            ]}
            value={formData.employees}
            placeholder="Select team size"
            onChange={(val) => handleChange("employees", val)}
            onBlur={() => handleBlur("employees")}
            hasError={Boolean(submitAttempted && errors.employees)}
          />
          {submitAttempted && errors.employees && (
            <span className="field-error">
              <Icon name="x" size={11} /> {errors.employees}
            </span>
          )}
        </div>
      </div>
      {submitError && (
        <div style={{ color: "#ef4444", fontSize: "12px", marginBottom: "8px" }} role="alert">
          {submitError}
        </div>
      )}
      <button type="submit" className="btn form-submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Book a Demo"}
      </button>
      {!compact && (
        <small className="privacy">
          <Icon name="shield" size={14} /> Your details are safe with us. No spam.
        </small>
      )}
    </form>
  );
}

const people = [
  ["AK", "Ananya Kapoor", "Product Design", "Present"],
  ["RM", "Rohan Mehta", "Sales", "Present"],
  ["PS", "Priya Shah", "Finance", "On leave"],
  ["VN", "Vikram Nair", "Engineering", "Present"],
];

function PeopleMockup() {
  return (
    <div className="mockup people-mockup">
      <div className="mock-top">
        <div>
          <small>Good morning, Kavya</small>
          <strong>People overview</strong>
        </div>
        <span className="mock-avatar">KS</span>
      </div>
      <div className="mock-stats">
        <div>
          <span className="stat-icon purple">
            <Icon name="employee" />
          </span>
          <small>Total employees</small>
          <strong>248</strong>
          <em>+12 this month</em>
        </div>
        <div>
          <span className="stat-icon orange">
            <Icon name="attendance" />
          </span>
          <small>Present today</small>
          <strong>221</strong>
          <em>89% attendance</em>
        </div>
        <div>
          <span className="stat-icon green">
            <Icon name="leave" />
          </span>
          <small>On leave</small>
          <strong>08</strong>
          <em>3 pending</em>
        </div>
      </div>
      <div className="mock-table">
        <div className="table-head">
          <strong>Employee directory</strong>
          <span>
            <Icon name="search" size={15} /> Search people
          </span>
        </div>
        {people.map((p, i) => (
          <div className="person-row" key={p[1]}>
            <span className={`person-avatar a${i}`}>{p[0]}</span>
            <span>
              <strong>{p[1]}</strong>
              <small>{p[2]}</small>
            </span>
            <em className={p[3] === "On leave" ? "away" : ""}>{p[3]}</em>
            <b>•••</b>
          </div>
        ))}
      </div>
    </div>
  );
}

function LeaveMockup() {
  return (
    <div className="mockup phone-stage">
      <div className="mobile-card">
        <div className="mobile-head">
          <Logo />
          <span className="person-avatar a0">AK</span>
        </div>
        <small>Welcome back, Ananya</small>
        <h3>What would you like to do?</h3>
        <div className="quick-actions">
          <span>
            <b>
              <Icon name="clock" />
            </b>
            Clock in
          </span>
          <span>
            <b>
              <Icon name="leave" />
            </b>
            Apply leave
          </span>
          <span>
            <b>
              <Icon name="wallet" />
            </b>
            Payslip
          </span>
          <span>
            <b>
              <Icon name="finance" />
            </b>
            Claim
          </span>
        </div>
        <div className="location-card">
          <span>
            <Icon name="attendance" />
          </span>
          <div>
            <small>Today’s attendance</small>
            <strong>09:24 AM · Mumbai HQ</strong>
          </div>
          <em>On time</em>
        </div>
        <div className="balance-row">
          <div>
            <small>Casual leave</small>
            <strong>8.0 days</strong>
            <i>
              <span />
            </i>
          </div>
          <div>
            <small>Earned leave</small>
            <strong>14.5 days</strong>
            <i>
              <span />
            </i>
          </div>
        </div>
      </div>
      <div className="float-note note-one">
        <span>
          <Icon name="check" />
        </span>
        <div>
          <small>Attendance marked</small>
          <strong>Within office location</strong>
        </div>
      </div>
      <div className="float-note note-two">
        <span>
          <Icon name="document" />
        </span>
        <div>
          <small>March payslip</small>
          <strong>Ready to download</strong>
        </div>
      </div>
    </div>
  );
}

function ManagerMockup() {
  const { isIndia } = useCurrency();
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <div className="mockup manager-mockup">
      <div className="mock-top">
        <div>
          <small>Team workspace</small>
          <strong>Attendance & approvals</strong>
        </div>
        <span className="filter-pill">This week⌄</span>
      </div>
      <div className="team-summary">
        <div>
          <strong>92%</strong>
          <small>Team attendance</small>
        </div>
        <div className="mini-bars">
          {[74, 90, 83, 96, 88, 42, 25].map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} className={i > 4 ? "weekend" : ""} />
          ))}
        </div>
      </div>
      <div className="week-row">
        {days.map((d, i) => (
          <span key={i}>
            {d}
            <b className={i === 2 ? "current" : ""}>{12 + i}</b>
          </span>
        ))}
      </div>
      <div className="approval-card">
        <div>
          <span className="person-avatar a2">PS</span>
          <div>
            <strong>Priya Shah</strong>
            <small>Casual leave · 2 days</small>
          </div>
          <em>Pending</em>
        </div>
        <p>
          18 Mar – 19 Mar <span>•</span> Family event
        </p>
        <div>
          <button>Decline</button>
          <button>Approve</button>
        </div>
      </div>
      <div className="approval-card small">
        <div>
          <span className="person-avatar a1">RM</span>
          <div>
            <strong>Rohan Mehta</strong>
            <small>Reimbursement · {isIndia ? "₹2,450" : "$30"}</small>
          </div>
          <em>Pending</em>
        </div>
      </div>
    </div>
  );
}

function PayrollMockup() {
  const { isIndia } = useCurrency();
  return (
    <div className="mockup payroll-mockup">
      <div className="mock-top">
        <div>
          <small>Payroll</small>
          <strong>March 2025</strong>
        </div>
        <span className="filter-pill">
          <Icon name="download" size={14} /> Export
        </span>
      </div>
      <div className="payroll-total">
        <small>Net payroll</small>
        <strong>{isIndia ? "₹28,42,650" : "$34,500"}</strong>
        <span>
          <Icon name="check" size={14} /> Inputs verified
        </span>
      </div>
      <div className="payroll-breakdown">
        <div>
          <span>Gross pay</span>
          <strong>{isIndia ? "₹34.8L" : "$42.5K"}</strong>
          <i>
            <b style={{ width: "86%" }} />
          </i>
        </div>
        <div>
          <span>Deductions</span>
          <strong>{isIndia ? "₹6.4L" : "$7.8K"}</strong>
          <i>
            <b style={{ width: "35%" }} />
          </i>
        </div>
        <div>
          <span>Net pay</span>
          <strong>{isIndia ? "₹28.4L" : "$34.7K"}</strong>
          <i>
            <b style={{ width: "72%" }} />
          </i>
        </div>
      </div>
      <div className="payroll-progress">
        <div>
          <span className="done">
            <Icon name="check" />
          </span>
          <small>Inputs</small>
        </div>
        <i />
        <div>
          <span className="done">
            <Icon name="check" />
          </span>
          <small>Calculate</small>
        </div>
        <i />
        <div>
          <span>3</span>
          <small>Review</small>
        </div>
        <i />
        <div>
          <span>4</span>
          <small>Publish</small>
        </div>
      </div>
      <button className="run-payroll">
        Review & run payroll <Icon name="arrow" />
      </button>
    </div>
  );
}

function CEOMockup() {
  const branches = [
    ["Mumbai HQ", "96%", "128"],
    ["Bengaluru", "93%", "72"],
    ["Delhi NCR", "88%", "48"],
  ];
  return (
    <div className="mockup ceo-mockup">
      <div className="mock-top">
        <div>
          <small>Company overview</small>
          <strong>All branches</strong>
        </div>
        <span className="filter-pill">Last 30 days⌄</span>
      </div>
      <div className="ceo-grid">
        <div className="growth-card">
          <small>Workforce growth</small>
          <strong>
            248 <em>+8.4%</em>
          </strong>
          <div className="line-chart">
            <svg viewBox="0 0 300 85" preserveAspectRatio="none">
              <path d="M0 67 C40 58 55 70 88 48 S138 53 170 30 S235 42 300 8" />
              <path
                className="area"
                d="M0 67 C40 58 55 70 88 48 S138 53 170 30 S235 42 300 8 V85 H0Z"
              />
            </svg>
          </div>
        </div>
        <div className="donut-card">
          <small>Attendance</small>
          <div className="donut">
            <strong>
              92%<small>Average</small>
            </strong>
          </div>
        </div>
      </div>
      <div className="branch-list">
        <strong>Branch performance</strong>
        {branches.map((b, i) => (
          <div key={b[0]}>
            <span className={`branch-dot b${i}`}>
              <Icon name="branch" size={15} />
            </span>
            <span>
              <b>{b[0]}</b>
              <small>{b[2]} employees</small>
            </span>
            <em>
              {b[1]} <small>attendance</small>
            </em>
          </div>
        ))}
      </div>
    </div>
  );
}

const roleSections = [
  {
    role: "FOR HR TEAMS",
    title: "Centralise Your Workforce",
    body: "One reliable place for every employee record, document, and lifecycle moment — from joining to exit.",
    bullets: [
      "Searchable employee directory",
      "Bulk upload employee records",
      "Guided digital onboarding",
      "Documents & asset tracking",
    ],
    mock: <PeopleMockup />,
    link: "/solutions/hr-teams",
  },
  {
    role: "FOR EMPLOYEES",
    title: "Self-Service That Actually Works",
    body: "Give your people the freedom to handle everyday HR tasks from anywhere, on any device.",
    bullets: [
      "Apply and track leave",
      "Geo-fenced attendance",
      "Download payslips instantly",
      "Submit reimbursements",
    ],
    mock: <LeaveMockup />,
    link: "/features/employee-management",
  },
  {
    role: "FOR MANAGERS",
    title: "Approve Faster. Lead Better.",
    body: "Everything managers need to see, decide, and keep their teams moving — without chasing HR.",
    bullets: [
      "Live team attendance",
      "One-click leave approvals",
      "Smart approval workflows",
      "Team calendars & insights",
    ],
    mock: <ManagerMockup />,
    link: "/solutions/mid-sized-businesses",
  },
  {
    role: "FOR FINANCE",
    title: "Run Payroll in Minutes",
    body: "Bring every payroll input together and eliminate spreadsheet errors with accurate, automated calculations.",
    bullets: [
      "Unified payroll inputs",
      "Automatic calculations",
      "Statutory-ready reports",
      "One-click digital payslips",
    ],
    mock: <PayrollMockup />,
    link: "/solutions/finance-teams",
  },
  {
    role: "FOR FOUNDERS & EXECUTIVES",
    title: "Scale Across Every Branch",
    body: "Get a clear view of your entire workforce and the insights to make confident decisions as you grow.",
    bullets: [
      "Branch-level dashboards",
      "Custom holiday calendars",
      "Company-wide workforce view",
      "Decision-ready reports",
    ],
    mock: <CEOMockup />,
    link: "/solutions/enterprises",
  },
];

function RoleSection({
  item,
  index,
}: {
  item: typeof roleSections[number];
  index: number;
}) {
  const badges = [
    ["12 new profiles", "Records synced"],
    ["Clocked in", "Payslip ready"],
    ["3 approvals", "Team on track"],
    ["Inputs verified", "Payroll ready"],
    ["All branches", "Live insights"],
  ];
  return (
    <section className={`role-section ${index % 2 ? "reverse" : ""}`}>
      <div className="container role-grid">
        <div className="role-copy">
          <span className="role-label">
            <span>
              <Icon
                name={
                  ["employee", "role", "shield", "finance", "reports"][
                  index
                  ] as IconName
                }
              />
            </span>
            {item.role}
          </span>
          <h2>{item.title}</h2>
          <p>{item.body}</p>
          <ul className="max-md:!mx-auto max-md:!w-fit max-md:!max-w-full max-md:!min-w-0 max-md:!grid-cols-1">
            {item.bullets.map((x) => (
              <li key={x} className="max-md:!justify-start max-md:!text-left">
                <span className="max-md:!shrink-0">
                  <Icon name="check" size={14} />
                </span>
                {x}
              </li>
            ))}
          </ul>
          {index === 2 && (
            <div className="workflow workflow-in-copy">
              <div>
                {["Employee", "Manager", "HR", "Finance"].map((x, i) => (
                  <div key={x}>
                    <span>
                      <Icon
                        name={
                          ["employee", "role", "shield", "finance"][i] as IconName
                        }
                      />
                    </span>
                    <strong>{x}</strong>
                    {i < 3 && <Icon name="chevron" className="workflow-arrow" />}
                  </div>
                ))}
              </div>
            </div>
          )}
          <Link
            to={item.link}
            className="text-link max-md:!mx-auto max-md:!flex max-md:!w-fit max-md:!justify-center max-md:!text-center"
          >
            Explore this workspace <Icon name="arrow" size={17} />
          </Link>
        </div>
        <div className="role-visual">
          {item.mock}
          <span className="visual-badge badge-primary">
            <i>
              <Icon name="check" size={12} />
            </i>
            {badges[index][0]}
          </span>
          <span className="visual-badge badge-secondary">
            <i>
              <Icon name="sparkle" size={12} />
            </i>
            {badges[index][1]}
          </span>
        </div>
      </div>
      {index === 3 && (
        <div className="container formula">
          <small>EVERY INPUT, AUTOMATICALLY CONNECTED</small>
          <div className="formula-flow">
            <div>
              {["Attendance", "Leave", "Loans", "Reimbursements"].map(
                (x, i) => (
                  <span key={x}>
                    <Icon
                      name={
                        ["attendance", "leave", "loan", "wallet"][
                        i
                        ] as IconName
                      }
                    />
                    {x}
                  </span>
                )
              )}
            </div>
            <Icon name="arrow" className="formula-arrow" />
            <strong>
              <Icon name="sparkle" />
              Auto Calculation
            </strong>
            <Icon name="arrow" className="formula-arrow" />
            <em>
              <Icon name="document" />
              Payslips
            </em>
          </div>
        </div>
      )}
    </section>
  );
}

type ModuleCategory = "all" | "people" | "time" | "finance" | "ops";

interface ModuleData {
  id: string;
  icon: IconName;
  num: string;
  title: string;
  category: string;
  catGroup: ModuleCategory;
  desc: string;
  artType: number;
  features: string[];
}

const modulesData: ModuleData[] = [
  {
    id: "core-hr",
    icon: "employee",
    num: "01",
    title: "Core HR & Directory",
    category: "Workforce",
    catGroup: "people",
    desc: "Centralised employee records, department structures, and guided digital onboarding.",
    artType: 0,
    features: ["Org Hierarchy", "Employee Records", "Digital Onboarding"],
  },
  {
    id: "attendance",
    icon: "attendance",
    num: "02",
    title: "Attendance & Shifts",
    category: "Time Tracking",
    catGroup: "time",
    desc: "Touchless geo-fenced mobile clock-in, biometric terminal sync, and shift rosters.",
    artType: 2,
    features: ["Geo-Fencing", "Shift Rosters", "Biometric Sync"],
  },
  {
    id: "payroll",
    icon: "payroll",
    num: "03",
    title: "Automated Payroll",
    category: "Compensation",
    catGroup: "finance",
    desc: "1-click salary runs with automated PF, ESI, TDS statutory compliance and payslips.",
    artType: 0,
    features: ["1-Click Run", "PF & TDS Deductions", "Digital Payslips"],
  },
  {
    id: "leave",
    icon: "leave",
    num: "04",
    title: "Leave & Holidays",
    category: "Time Off",
    catGroup: "time",
    desc: "Custom leave quotas, sandwich policy rules, regional holidays, and fast manager approvals.",
    artType: 2,
    features: ["Leave Balances", "Holiday Calendars", "Manager Approvals"],
  },
  {
    id: "documents",
    icon: "document",
    num: "05",
    title: "Document Vault",
    category: "File Vault",
    catGroup: "ops",
    desc: "Encrypted digital repository for employment contracts, offer letters, and e-signatures.",
    artType: 0,
    features: ["e-Signatures", "Encrypted Vault", "KYC Repository"],
  },
  {
    id: "assets",
    icon: "asset",
    num: "06",
    title: "Asset Tracker",
    category: "Hardware",
    catGroup: "ops",
    desc: "Assign laptops, monitors, and equipment to team members with digital handover slips.",
    artType: 1,
    features: ["Equipment Handover", "Serial Log", "Return Slips"],
  },
  {
    id: "timesheets",
    icon: "calendar",
    num: "07",
    title: "Timesheets & Hours",
    category: "Billable Time",
    catGroup: "time",
    desc: "Log client project hours, task milestones, and streamline manager sign-offs for billing.",
    artType: 2,
    features: ["Project Hours", "Client Billing", "Manager Sign-off"],
  },
  {
    id: "expenses",
    icon: "finance",
    num: "08",
    title: "Reimbursements",
    category: "Expense Claims",
    catGroup: "finance",
    desc: "Snap receipts on mobile, route to managers, and reimburse directly with monthly payroll.",
    artType: 0,
    features: ["Receipt Uploads", "Approval Flow", "Payroll Payout"],
  },
  {
    id: "analytics",
    icon: "reports",
    num: "09",
    title: "People Analytics",
    category: "Intelligence",
    catGroup: "ops",
    desc: "Real-time workforce retention trends, salary costs, and decision-ready reports.",
    artType: 1,
    features: ["Headcount Trends", "Attrition Reports", "Salary Analytics"],
  },
  {
    id: "recruitment",
    icon: "role",
    num: "10",
    title: "Recruitment Pipeline",
    category: "Hiring",
    catGroup: "people",
    desc: "Track candidate pipelines, interview scorecards, and automate offer letter dispatch.",
    artType: 1,
    features: ["Candidate Stages", "Scorecards", "1-Click Offers"],
  },
  {
    id: "performance",
    icon: "setup",
    num: "11",
    title: "Performance & OKRs",
    category: "Appraisals",
    catGroup: "people",
    desc: "Continuous peer feedback, quarterly OKRs, and transparent appraisal rating matrices.",
    artType: 0,
    features: ["Quarterly OKRs", "360° Feedback", "Rating Matrices"],
  },
  {
    id: "globe",
    icon: "globe",
    num: "12",
    title: "Multi-Branch Ops",
    category: "Global Sites",
    catGroup: "ops",
    desc: "Branch-specific shift policies, holiday calendars, and centralized company-wide oversight.",
    artType: 3,
    features: ["Branch Rules", "Regional Holidays", "Unified View"],
  },
];

function ModuleCarousel3D() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [dragStartX, setDragStartX] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % modulesData.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + modulesData.length) % modulesData.length);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % modulesData.length);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    setDragStartX(e.clientX);
    setDragOffset(0);
    isDraggingRef.current = true;
    setIsPaused(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || dragStartX === null) return;
    setDragOffset(e.clientX - dragStartX);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (dragOffset > 45) {
      handlePrev();
    } else if (dragOffset < -45) {
      handleNext();
    }
    setDragStartX(null);
    setDragOffset(0);
    setIsPaused(false);
  };

  const total = modulesData.length;

  return (
    <div
      className="carousel-3d-wrapper"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        if (!isDraggingRef.current) setIsPaused(false);
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div className="carousel-3d-stage">
        <div className="carousel-ambient-glow" />

        <button
          type="button"
          className="carousel-nav-btn prev-btn"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label="Previous module"
        >
          <Icon name="chevron" size={20} className="rotate-180" />
        </button>

        <button
          type="button"
          className="carousel-nav-btn next-btn"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label="Next module"
        >
          <Icon name="chevron" size={20} />
        </button>

        <div className="carousel-3d-cylinder">
          {modulesData.map((item, index) => {
            let offset = index - activeIndex;
            while (offset > total / 2) offset -= total;
            while (offset < -total / 2) offset += total;

            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 3;
            if (!isVisible) return null;

            return (
              <div
                key={item.id}
                className={`card-3d-item ${isCenter ? "is-center" : ""} offset-${offset}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!isCenter) {
                    setActiveIndex(index);
                  }
                }}
              >
                <div className="card-3d-inner">
                  <div className="card-top-row">
                    <span className="card-module-icon">
                      <Icon name={item.icon} size={20} />
                    </span>
                    <span className="card-num-badge">{item.num}</span>
                  </div>

                  <div className="card-info">
                    <strong className="card-title">{item.title}</strong>
                    <p className="card-desc">{item.desc}</p>
                  </div>

                  <div className={`card-art art${item.artType}`}>
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>

                  <div className="card-tags-row">
                    {item.features.map((feat) => (
                      <span key={feat} className="card-tag">
                        <Icon name="check" size={11} /> {feat}
                      </span>
                    ))}
                  </div>

                  <div className="card-bottom-row">
                    <Link to="/product" className="card-explore-link">
                      Explore <Icon name="chevron" size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="carousel-bottom-bar">
        <div className="carousel-counter">
          <span className="counter-current">{String(activeIndex + 1).padStart(2, "0")}</span>
          <span className="counter-sep">/</span>
          <span className="counter-total">12</span>
          <span className="counter-title">{modulesData[activeIndex].title}</span>
        </div>

        <div className="carousel-dots-list">
          {modulesData.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              className={`carousel-dot ${idx === activeIndex ? "active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(idx);
              }}
              aria-label={`Jump to ${m.title}`}
            />
          ))}
        </div>

        <button
          type="button"
          className="carousel-pause-toggle"
          onClick={(e) => {
            e.stopPropagation();
            setIsPaused(!isPaused);
          }}
          title={isPaused ? "Resume auto-rotation" : "Pause auto-rotation"}
        >
          {isPaused ? "▶ Resume" : "❚❚ Pause"}
        </button>
      </div>
    </div>
  );
}

function PriceEstimator() {
  const { openDemoModal } = useDemoModal();
  const { isIndia, currencySymbol, formatSetup } = useCurrency();
  const [plan, setPlan] = useState<"standard" | "professional" | "enterprise">("standard");
  const [users, setUsers] = useState(75);
  const rangeProgress = Math.min(100, Math.max(0, ((users - 1) / 999) * 100));

  const price = useMemo(() => {
    if (plan === "enterprise") return 0;
    if (isIndia) {
      return plan === "standard"
        ? Math.max(5000, users * 99)
        : Math.max(10000, users * 199);
    } else {
      // International / USD pricing: Standard $1.50/user (min $65), Professional $2.50/user (min $130)
      return plan === "standard"
        ? Math.max(65, Math.round(users * 1.5))
        : Math.max(130, Math.round(users * 2.5));
    }
  }, [plan, users, isIndia]);

  const setupText = formatSetup(plan);

  return (
    <div className="estimator">
      <div className="plan-options">
        {(
          [
            ["standard", "Standard", "Essential HR, attendance & payroll"],
            ["professional", "Professional", "Automation, expenses & insights"],
            ["enterprise", "Enterprise", "Advanced controls for complex teams"],
          ] as const
        ).map(([id, name, desc]) => (
          <button
            key={id}
            className={plan === id ? "active" : ""}
            onClick={() => setPlan(id)}
          >
            <span>{plan === id && <Icon name="check" size={14} />}</span>
            <strong>
              {name}
              {id === "professional" && <em>POPULAR</em>}
            </strong>
            <small>{desc}</small>
          </button>
        ))}
      </div>
      <div className={`estimator-panel ${plan === "enterprise" ? "estimator-panel--enterprise" : ""}`}>
        {plan === "enterprise" ? (
          <div className="enterprise-price">
            {/* Soft decorative background circles */}
            <div className="enterprise-bg-decor" aria-hidden="true">
              <span className="enterprise-decor-circle-1" />
              <span className="enterprise-decor-circle-2" />
              <span className="enterprise-decor-circle-3" />
            </div>

            {/* Rounded Icon Badge */}
            <div className="enterprise-icon-box" aria-hidden="true">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 21h18" />
                <path d="M5 21V11l4-2v12" />
                <path d="M9 21V5l6-2v18" />
                <path d="M15 21V9l4 2v10" />
                <path d="M12 7h.01M12 10h.01M12 13h.01M12 16h.01M7 13h.01M7 16h.01M17 13h.01M17 16h.01" />
              </svg>
            </div>

            {/* Two-line bold heading */}
            <h3 className="enterprise-title">
              Built around
              <br />
              your <span className="enterprise-title-accent">business</span>
            </h3>

            {/* Subtitle */}
            <p className="enterprise-subtitle">
              Let&rsquo;s create a plan for your scale, structure, and security needs.
            </p>

            {/* Primary Pill CTA Button */}
            <button
              type="button"
              className="enterprise-sales-btn"
              onClick={() =>
                openDemoModal({
                  title: "Talk to Sales",
                  subtitle: "Connect with our workforce solution experts for a tailored enterprise consultation.",
                  defaultInterest: "Enterprise Solution",
                })
              }
            >
              <span>Talk to Sales</span>
              <Icon name="arrow" size={16} />
            </button>

            {/* Bottom 3 Trust Points Strip */}
            <div className="enterprise-trust-strip">
              <div className="enterprise-trust-item">
                <span className="enterprise-trust-icon" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 16l6-6 4 4 8-8" />
                    <path d="M17 6h4v4" />
                    <path d="M5 21v-2M9 21v-4M13 21v-3M17 21v-6M21 21v-7" />
                  </svg>
                </span>
                <span className="enterprise-trust-text">
                  Scalable
                  <br />
                  for growth
                </span>
              </div>

              <div className="enterprise-trust-divider" aria-hidden="true" />

              <div className="enterprise-trust-item">
                <span className="enterprise-trust-icon" aria-hidden="true">
                  <Icon name="shield" size={20} />
                </span>
                <span className="enterprise-trust-text">
                  Enterprise-grade
                  <br />
                  security
                </span>
              </div>

              <div className="enterprise-trust-divider" aria-hidden="true" />

              <div className="enterprise-trust-item">
                <span className="enterprise-trust-icon" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                    <path d="M12 22c2 0 4-1 4-2.5" />
                  </svg>
                </span>
                <span className="enterprise-trust-text">
                  Dedicated
                  <br />
                  support
                </span>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="user-input">
              <label htmlFor="users">How many employees?</label>
              <div>
                <button onClick={() => setUsers(Math.max(1, users - 10))}>−</button>
                <input
                  id="users"
                  type="number"
                  min="1"
                  value={users}
                  onChange={(e) => setUsers(Math.max(1, Number(e.target.value)))}
                />
                <button onClick={() => setUsers(users + 10)}>+</button>
              </div>
            </div>
            <input
              aria-label="Number of employees"
              className="range"
              type="range"
              min="1"
              max="1000"
              value={users}
              style={{
                background: `linear-gradient(90deg, #004B49 0 ${rangeProgress}%, #E5EAEA ${rangeProgress}% 100%)`,
              }}
              onChange={(e) => setUsers(Number(e.target.value))}
            />
            <div className="range-labels">
              <span>1</span>
              <span>250</span>
              <span>500</span>
              <span>750</span>
              <span>1000+</span>
            </div>
            <div className="estimate-result">
              <small>YOUR ESTIMATED MONTHLY PRICE</small>
              <div>
                <strong>{currencySymbol}{price.toLocaleString(isIndia ? "en-IN" : "en-US")}</strong>
                <span>
                  / month
                  <br />
                  <em>{isIndia ? "+ GST" : "billed monthly"}</em>
                </span>
              </div>
              <p>
                <Icon name="check" size={16} /> Minimum plan covers up to 50 users
              </p>
            </div>
            <div className="setup-price">
              <span>
                <Icon name="setup" size={20} />
              </span>
              <div>
                <small>ONE-TIME SETUP</small>
                <strong>From {setupText}</strong>
              </div>
              <em>Includes migration, configuration & training</em>
            </div>
            <Button
              className="estimate-cta"
              onClick={() =>
                openDemoModal({
                  title: "Get an Exact Quote",
                  subtitle: `Personalized quote estimate for ${users} employees on the ${plan.charAt(0).toUpperCase() + plan.slice(1)} plan.`,
                  defaultInterest: `${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan - ${users} Employees`,
                })
              }
            >
              Get an exact quote <Icon name="arrow" />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

const faqs = [
  [
    "How long does setup take?",
    "Most teams go live in 2–4 weeks. Your dedicated implementation specialist handles configuration, data import, and team training.",
  ],
  [
    "Can I explore Zentilos before booking a demo?",
    "Yes. Browse the product, solutions, pricing, and guides on this website, then book a live demo when you're ready for a tailored walkthrough.",
  ],
  [
    "Is payroll compliant with statutory regulations?",
    "Yes. Payroll supports PF, ESI, PT, TDS, and other statutory requirements with ready-to-use reports.",
  ],
  [
    "Can employees use it on mobile?",
    "Absolutely. Employees can mark attendance, apply for leave, download payslips, and submit expenses from any device.",
  ],
  [
    "What support do we get after launch?",
    "Every plan includes guided onboarding and ongoing customer support. Professional and Enterprise plans include priority support.",
  ],
];

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {faqs.map((f, i) => (
        <div className={`faq-item ${open === i ? "open" : ""}`} key={f[0]}>
          <button onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{f[0]}</span>
            <i>{open === i ? "−" : "+"}</i>
          </button>
          {open === i && <p>{f[1]}</p>}
        </div>
      ))}
    </div>
  );
}

function CountUp({
  target,
  suffix = "",
  decimals = 0,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
}) {
  const [value, setValue] = useState(0);
  const elementRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        const startedAt = performance.now();
        const animate = (now: number) => {
          const progress = Math.min((now - startedAt) / 1100, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          setValue(target * eased);
          if (progress < 1) frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.6 }
    );
    if (elementRef.current) observer.observe(elementRef.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <span ref={elementRef}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function Home() {
  const { openDemoModal } = useDemoModal();
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("main section");
    sections.forEach((section) => section.classList.add("reveal-section"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -50px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Exclude "How long does setup take?" from Home FAQPage schema per canonical assignment (kept on /faq)
  const homeSchemaFaqs = useMemo(() => {
    return faqs
      .filter((f) => f[0] !== "How long does setup take?")
      .map((f) => ({ question: f[0], answer: f[1] }));
  }, []);

  return (
    <div className="app-shell">
      <SEO
        title="All-in-One HRMS Software for Growing Businesses"
        description="Replace spreadsheets with one HR, payroll and attendance system for every branch. Run payroll in minutes and approve faster. Request a demo."
        canonicalPath="/"
        additionalSchemas={[buildFAQSchema(homeSchemaFaqs, "/")]}
      />

      <Navbar />

      <main className="home-page-main">
        <section className="corporate-hero-section" id="demo">
          {/* Right-aligned photo with seamless gradient fade to white */}
          <div className="corporate-hero-bg-wrapper" aria-hidden="true">
            <div className="corporate-hero-media">
              <img
                src="/images/home-hero-banner.webp"
                alt="Zentilos enterprise HR and payroll leaders collaborating"
                className="corporate-hero-image"
                width={675}
                height={472}
                fetchPriority="high"
                loading="eager"
                decoding="async"
              />
              <div className="corporate-hero-gradient-overlay" />
            </div>
          </div>

          <div className="container corporate-hero-container">
            <div className="corporate-hero-content">
              {/* Eyebrow in signature Plum #004B49 replacing the green from reference */}
              <div className="corporate-hero-eyebrow">
                ✦ INNOVATE. CONNECT. GROW. ✦
              </div>

              {/* Bold, commanding, clean corporate headline */}
              <h1 className="corporate-hero-title">
                <span className="hero-title-line">Complete</span>
                <span className="hero-title-line">
                  <span className="hero-highlight-plum">Workforce Management</span>
                </span>
                <span className="hero-title-line">in One System</span>
              </h1>

              <div className="corporate-hero-mobile-visual">
                <img
                  src="/images/home-hero-banner.webp"
                  alt="Zentilos enterprise HR and payroll leaders collaborating"
                  className="corporate-hero-mobile-image"
                  width={675}
                  height={472}
                  loading="eager"
                  decoding="async"
                />
              </div>

              {/* Clean descriptive paragraph */}
              <p className="corporate-hero-description">
                From automated attendance to statutory payroll, we provide innovative workforce
                solutions that keep your entire business connected, efficient, and compliant.
              </p>

              {/* Two Action Buttons matching the reference image styling */}
              <CtaButtonGroup
                className="corporate-hero-actions"
                primary={{
                  label: "Book a Demo",
                  className: "corporate-hero-btn-primary",
                  onClick: () => openDemoModal(),
                  icon: <Icon name="arrow" size={14} />,
                  iconBox: true,
                  iconClassName: "corporate-btn-arrow-box",
                }}
                secondary={{
                  label: "Explore Features",
                  to: "/product",
                  className: "corporate-hero-btn-secondary",
                  icon: <Icon name="arrow" size={14} />,
                }}
              />
            </div>
          </div>

          {/* Social Proof Companies Strip */}
          {/* <div className="container company-strip">
            <span>POWERING PEOPLE AT</span>
            <div>
              <strong>northstar</strong>
              <strong>Wakefit</strong>
              <strong>
                orbit<span>works</span>
              </strong>
              <strong>UrbanBite</strong>
              <strong>novus</strong>
            </div>
          </div> */}
        </section>

        <section className="difference-showcase-section" id="platform">
          <div className="container">
            <SectionHeading
              eyebrow="✦ THE DIFFERENCE ✦"
              title="From HR chaos to total clarity"
              body="See what changes when your people operations, attendance, and payroll run on Zentilos."
              center
            />

            {/* Main Side-by-Side Comparison Container */}
            <div className="diff-showcase-wrapper">
              {/* LEFT CARD: MANUAL / TRADITIONAL PROCESS */}
              <div className="diff-card-manual">
                <div className="diff-manual-header">
                  <span className="diff-manual-tag">
                    <Icon name="clock" size={14} />
                    <span>Manual / Traditional Process</span>
                  </span>
                  <h3 className="diff-manual-title">
                    Manual / Traditional Process
                  </h3>
                </div>

                <div className="diff-manual-list">
                  <div className="diff-manual-item">
                    <span className="diff-manual-point-icon" aria-hidden="true">
                      <Icon name="phone" size={18} />
                    </span>
                    <div className="diff-manual-text">
                      <strong className="diff-manual-item-title">HR calls employees manually</strong>
                      <p className="diff-manual-item-desc">Time-consuming follow-ups every day</p>
                    </div>
                  </div>

                  <div className="diff-manual-item">
                    <span className="diff-manual-point-icon" aria-hidden="true">
                      <Icon name="clock" size={18} />
                    </span>
                    <div className="diff-manual-text">
                      <strong className="diff-manual-item-title">Attendance manually verified</strong>
                      <p className="diff-manual-item-desc">High chance of errors and proxy entries</p>
                    </div>
                  </div>

                  <div className="diff-manual-item">
                    <span className="diff-manual-point-icon" aria-hidden="true">
                      <Icon name="calendar" size={18} />
                    </span>
                    <div className="diff-manual-text">
                      <strong className="diff-manual-item-title">Missing entries every day</strong>
                      <p className="diff-manual-item-desc">Incomplete data leads to payroll delays</p>
                    </div>
                  </div>

                  <div className="diff-manual-item">
                    <span className="diff-manual-point-icon" aria-hidden="true">
                      <Icon name="payroll" size={18} />
                    </span>
                    <div className="diff-manual-text">
                      <strong className="diff-manual-item-title">Payroll corrections every month</strong>
                      <p className="diff-manual-item-desc">Rework, disputes and loss of productivity</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* FLOATING CENTRAL "Vs" BADGE */}
              <div className="diff-vs-badge" aria-hidden="true">
                <span>Vs</span>
              </div>

              {/* RIGHT CARD: ZENTILOS AUTOMATED PROCESS */}
              <div className="diff-card-automated">
                {/* Background Executive Working Photo */}
                <div className="diff-automated-bg-media">
                  <img
                    src="/images/difference-automated-pro.webp"
                    alt="Zentilos automated workforce management"
                    className="diff-automated-photo"
                    width={1200}
                    height={896}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="diff-automated-gradient-overlay" />
                </div>

                {/* Content Overlay with Balanced 2-Column Structure */}
                <div className="diff-automated-content">
                  {/* Left Column: Top Header + Bottom 2 Capability Badges */}
                  <div className="diff-auto-col-left">
                    <div className="diff-automated-header">
                      <span className="diff-automated-tag">
                        <span className="diff-automated-logo-mark" aria-hidden="true">
                          <svg
                            viewBox="0 0 100 100"
                            width="20"
                            height="20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle cx="50" cy="50" r="50" fill="#FFFFFF" />
                            <path
                              d="M34 29H70L28 71H46"
                              stroke="#004B49"
                              strokeWidth="15"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <circle cx="71" cy="70" r="9" fill="#FFB969" />
                          </svg>
                        </span>
                        <span>ZENTILOS</span>
                      </span>
                      <h3 className="diff-automated-title">
                        Zentilos Automated<br />Process
                      </h3>
                    </div>

                    <div className="diff-auto-badges-left">
                      {/* Floating Card 1: Biometric Attendance Synced */}
                      <div className="diff-floating-pill-card">
                        <span className="diff-pill-card-icon">
                          <Icon name="attendance" size={16} />
                        </span>
                        <span className="diff-pill-card-label">Biometric Attendance Synced Instantly</span>
                        <span className="diff-pill-card-check">✓</span>
                      </div>

                      {/* Floating Card 2: Automated Workflow */}
                      <div className="diff-floating-pill-card">
                        <span className="diff-pill-card-icon">
                          <Icon name="zap" size={16} />
                        </span>
                        <span className="diff-pill-card-label">Automated Workflow End to End</span>
                        <span className="diff-pill-card-check">✓</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: 2 Capability Badges Aligned Straight with Bottom Left */}
                  <div className="diff-auto-col-right">
                    {/* Floating Card 3: No Missing Entries */}
                    <div className="diff-floating-pill-card">
                      <span className="diff-pill-card-icon">
                        <Icon name="calendar" size={16} />
                      </span>
                      <span className="diff-pill-card-label">No Missing Entries Any Day</span>
                      <span className="diff-pill-card-check">✓</span>
                    </div>

                    {/* Floating Card 4: Payroll Ready */}
                    <div className="diff-floating-pill-card">
                      <span className="diff-pill-card-icon">
                        <Icon name="payroll" size={16} />
                      </span>
                      <span className="diff-pill-card-label">Payroll-Ready Every Day</span>
                      <span className="diff-pill-card-check">✓</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="setup-section" id="built-around-your-business">
          <div className="container">
            <SectionHeading
              eyebrow="✦ BUILT AROUND YOUR BUSINESS ✦"
              title="Your organization, your rules"
              body="Configure Zentilos to match how your company actually works — not the other way around."
              center
            />
            <div className="setup-grid">
              {[
                {
                  icon: "branch",
                  image: "/images/setup-card-org.webp",
                  title: "Organization structure",
                  desc: "Map every branch, department and reporting hierarchy with complete structural clarity.",
                  linkText: "Explore hierarchies",
                  href: "/features/employee-management",
                  points: [
                    "Branch & Regional Hierarchies",
                    "Departments & Cost Centers",
                    "Manager Reporting Trees",
                  ],
                },
                {
                  icon: "role",
                  image: "/images/setup-card-roles.webp",
                  title: "Custom roles",
                  desc: "Give each person exactly the access they need across admin, branch, and team portals.",
                  linkText: "Manage custom roles",
                  href: "/features/roles-permissions",
                  points: [
                    "HR Admins & Payroll Leads",
                    "Branch & Shift Managers",
                    "Employee Self-Service Portal",
                  ],
                },
                {
                  icon: "calendar",
                  image: "/images/setup-card-calendar.webp",
                  title: "Work calendars",
                  desc: "Configure flexible shifts, location holiday calendars, and rotational office schedules.",
                  linkText: "Configure work calendars",
                  href: "/features/attendance-management",
                  points: [
                    "Rotational & Flexible Shifts",
                    "Location Holiday Calendars",
                    "Weekend & Overtime Rules",
                  ],
                },
                {
                  icon: "globe",
                  image: "/images/country-based-card.webp",
                  title: "Multi-country ready",
                  desc: "Run localized workforce policies and statutory payroll accurately across all regions.",
                  linkText: "Explore global compliance",
                  href: "/features/payroll-management",
                  points: [
                    "Local Statutory Compliance",
                    "Multi-Currency Payroll Setup",
                    "Regional Policy Controls",
                  ],
                },
              ].map((item, i) => (
                <div className="setup-card sf-setup-card" key={item.title}>
                  <div className="setup-card-visual">
                    <img
                      src={item.image}
                      alt={item.title}
                      className={`setup-card-img setup-card-img-${i}`}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="setup-card-visual-overlay" aria-hidden="true" />
                    <span className={`setup-card-badge setup-icon i${i}`}>
                      <Icon name={item.icon as IconName} />
                    </span>
                  </div>

                  <div className="setup-card-body">
                    <strong className="setup-card-title">{item.title}</strong>
                    <p className="setup-card-desc">{item.desc}</p>

                    <ul className="setup-card-points">
                      {item.points.map((pt) => (
                        <li key={pt} className="setup-card-point-item">
                          <span className="setup-point-check-badge" aria-hidden="true">
                            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                              <path
                                d="M10 3L4.5 8.5L2 6"
                                stroke="#004B49"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <Link to={item.href} className="setup-card-link">
                      <span>{item.linkText}</span>
                      <svg
                        className="setup-card-link-arrow"
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <line x1="3.5" y1="8" x2="12.5" y2="8" />
                        <polyline points="8.5 4 12.5 8 8.5 12" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {false && (
          <>
            <section
              className="business-setup-v2"
              aria-label="Built around your business: Your organization, your rules"
            >
              <div className="container">
                <div className="business-setup-v2-layout">
                  <div className="business-setup-v2-intro">
                    <span className="business-setup-v2-eyebrow">✦ BUILT AROUND YOUR BUSINESS ✦</span>
                    <h2>Your organization, <span>your rules.</span></h2>
                    <p>
                      Set up your people, permissions, schedules, and locations around the way your
                      business actually works.
                    </p>
                  </div>
                  <div className="business-setup-v2-grid">
                    {[
                      {
                        icon: "branch",
                        title: "Organization structure",
                        desc: "Bring every branch, department, and reporting line into one clear structure.",
                        points: [
                          "Branch & Regional Hierarchies",
                          "Departments & Cost Centers",
                          "Manager Reporting Trees",
                        ],
                        href: "/features/employee-management#cap-block-profiles-directory",
                      },
                      {
                        icon: "role",
                        title: "Roles & permissions",
                        desc: "Give every person the right access for their responsibilities.",
                        points: [
                          "HR Admins & Payroll Leads",
                          "Branch & Shift Managers",
                          "Employee Self-Service Portal",
                        ],
                        href: "/features/roles-permissions",
                      },
                      {
                        icon: "calendar",
                        title: "Work calendars",
                        desc: "Coordinate shifts, work weeks, and local holidays by location.",
                        points: [
                          "Rotational & Flexible Shifts",
                          "Location Holiday Calendars",
                          "Weekend & Overtime Rules",
                        ],
                        href: "/features/attendance-management",
                      },
                      {
                        icon: "globe",
                        title: "Built for every region",
                        desc: "Manage localized people policies and payroll as you grow.",
                        points: [
                          "Local Statutory Compliance",
                          "Multi-Currency Payroll Setup",
                          "Regional Policy Controls",
                        ],
                        href: "/features/payroll-management",
                      },
                    ].map((item, index) => (
                      <article className="business-setup-v2-card" key={item.title}>
                        <span className="business-setup-v2-icon">
                          <Icon name={item.icon as IconName} />
                        </span>
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                        <ul className="business-setup-v2-points">
                          {item.points.map((point) => (
                            <li key={point}>
                              <span aria-hidden="true">✓</span>
                              {point}
                            </li>
                          ))}
                        </ul>
                        <Link to={item.href} className="business-setup-v2-link">
                          Explore <span aria-hidden="true">↗</span>
                        </Link>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section
              className="business-setup-v3"
              aria-label="Built around your business 3.0"
            >
              <div className="container">
                <SectionHeading
                  eyebrow="✦ BUILT AROUND YOUR BUSINESS 3.0 ✦"
                  title="The right setup for every team"
                  body="Bring your people, locations and policies together in one workforce platform."
                  center
                />
                <div className="business-setup-v3-grid">
                  {[
                    {
                      icon: "branch",
                      image: "/images/branch-regional.webp",
                      imageAlt: "Colleagues collaborating in a bright regional office",
                      title: "Organization structure",
                      desc: "Connect every branch, department and reporting line in one clear view.",
                      href: "/features/employee-management",
                    },
                    {
                      icon: "role",
                      image: "/images/roles-hero-showcase.webp",
                      imageAlt: "Business team reviewing access and policy information",
                      title: "Roles & permissions",
                      desc: "Give every manager, HR admin and employee access that fits their role.",
                      href: "/features/roles-permissions",
                    },
                    {
                      icon: "calendar",
                      image: "/images/work-process-team.webp",
                      imageAlt: "Team planning work together around a table",
                      title: "Work calendars",
                      desc: "Coordinate shifts, working weeks and holidays across every location.",
                      href: "/features/attendance-management",
                    },
                    {
                      icon: "globe",
                      image: "/images/branch-hq.webp",
                      imageAlt: "Global operations team monitoring locations around the world",
                      title: "Global workforce",
                      desc: "Manage localized policies and payroll as your organization grows.",
                      href: "/features/payroll-management",
                    },
                  ].map((item) => (
                    <article className="business-setup-v3-card" key={item.title}>
                      <img
                        className="business-setup-v3-image"
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="business-setup-v3-icon" aria-hidden="true">
                        <Icon name={item.icon as IconName} />
                      </span>
                      <div className="business-setup-v3-body">
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                        <Link to={item.href} className="business-setup-v3-link">
                          Learn more <span aria-hidden="true">↗</span>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        <div id="solutions">
          {roleSections.map((item, index) => (
            <RoleSection item={item} index={index} key={item.role} />
          ))}
        </div>

        <section className="modules-section">
          <div className="container">
            <SectionHeading
              eyebrow="✦ ONE COMPLETE PLATFORM ✦"
              title="Everything your people team needs"
              body="Start with what you need today. Add more as your business grows."
              center
            />
            <ModuleCarousel3D />
          </div>
        </section>

        <MobileAppPromoSection />

        <section className="pricing-section" id="pricing">
          <div className="container">
            <SectionHeading
              eyebrow="✦ SIMPLE, TRANSPARENT PRICING ✦"
              title="Estimate your investment"
              body="No hidden costs. Adjust the team size to see an instant estimate."
              center
            />
            <PriceEstimator />
          </div>
        </section>

        {/* <section className="proof-section" id="customers">
          <div className="container">
            <div className="stats-row">
              <div>
                <strong>
                  <CountUp target={500} suffix="+" />
                </strong>
                <span>Businesses trust Zentilos</span>
              </div>
              <div>
                <strong>
                  <CountUp target={98} suffix="%" />
                </strong>
                <span>On-time payroll rate</span>
              </div>
              <div>
                <strong>
                  <CountUp target={2.4} decimals={1} suffix="M+" />
                </strong>
                <span>Attendance logs monthly</span>
              </div>
              <div>
                <strong>
                  <CountUp target={4.8} decimals={1} suffix="/5" />
                </strong>
                <span>Average customer rating</span>
              </div>
            </div>
            <SectionHeading
              eyebrow="✦ CUSTOMER STORIES ✦"
              title="Loved by teams that are growing"
              center
            />
            <div className="testimonials">
              <article>
                <div className="story-company-name">UrbanBite</div>
                <p>
                  Zentilos brought our five branches onto one system in under three weeks. Payroll
                  that took us four days now takes a few hours.
                </p>
                <div>
                  <span className="customer-avatar ca1">NS</span>
                  <div>
                    <strong>Neha Srinivasan</strong>
                    <small>Head of People, UrbanBite</small>
                  </div>
                  <em>★★★★★</em>
                </div>
              </article>
              <article>
                <div className="story-company-name">Northstar Logistics</div>
                <p>
                  Our employees actually use it. Attendance is transparent, leave approvals are
                  quick, and our managers finally have the visibility they need.
                </p>
                <div>
                  <span className="customer-avatar ca2">AM</span>
                  <div>
                    <strong>Arjun Malhotra</strong>
                    <small>COO, Northstar Logistics</small>
                  </div>
                  <em>★★★★★</em>
                </div>
              </article>
              <article>
                <div className="story-company-name">OrbitWorks</div>
                <p>
                  The support during migration was exceptional. The team understood complex statutory payroll
                  and helped us configure every policy correctly.
                </p>
                <div>
                  <span className="customer-avatar ca3">RD</span>
                  <div>
                    <strong>Ria Desai</strong>
                    <small>Finance Director, OrbitWorks</small>
                  </div>
                  <em>★★★★★</em>
                </div>
              </article>
            </div>
          </div>
        </section> */}

        <section className="faq-section">
          <div className="container faq-grid">
            <div>
              <SectionHeading
                eyebrow="✦ QUESTIONS, ANSWERED ✦"
                title="Everything you need to know"
                body="Can’t find what you’re looking for? Our team is happy to help."
              />
              <Link className="text-link" to="/faq">
                View all FAQs <Icon name="arrow" size={17} />
              </Link>
            </div>
            <FAQ />
          </div>
        </section>
      </main>

      <FooterCTA secondaryButtonLink="/product" />

      <Footer />
    </div>
  );
}

export default Home;
