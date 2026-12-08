import { Link } from "react-router-dom";

const roles = [
  ["Students", "Follow structured courses, solve coding problems in the browser, take part in contests and track progress with real statistics."],
  ["Instructors", "Create courses, lessons, questions and test cases, set assignments with deadlines and see how students perform. An admin reviews content before it goes live."],
  ["Admins", "Approve content and instructors, manage users, monitor submissions, publish announcements and read platform reports."],
];

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-forest">About CodeLab</h1>
      <p className="text-muted mt-3 text-lg">CodeLab is a place to learn programming by doing. Read a short lesson, write code, run it, and see at once whether it passes the tests.</p>

      <div className="grid md:grid-cols-3 gap-4 mt-8">
        {roles.map(([t, d]) => <div key={t} className="card p-5"><h2 className="font-semibold text-forest">{t}</h2><p className="text-sm text-muted mt-2">{d}</p></div>)}
      </div>

      <div className="card p-6 mt-8">
        <h2 className="font-semibold text-forest">How your code is checked</h2>
        <p className="text-sm mt-2 leading-6">When you submit a solution, it runs on a separate, isolated code-execution service against the question's test cases. Your output is compared with the expected output, and you see which tests passed. Hidden test cases only show pass or fail, so they stay fair for everyone. Supported languages are C, C++, Java, Python, JavaScript and C#.</p>
      </div>

      <div className="flex gap-3 mt-8"><Link to="/register" className="btn btn-primary">Create an account</Link><Link to="/contact" className="btn btn-ghost">Contact us</Link></div>
    </div>
  );
}
