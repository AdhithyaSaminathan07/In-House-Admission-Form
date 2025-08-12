


  const InternshipForm = () => {
    return (
      <div className="min-h-screen w-full bg-gray-100 py-12 px-4 md:px-10 flex justify-center items-start">

        <img
          src="/tech-v.gif" // <-- make sure this is inside the public folder
          alt="Tech Vaseegrah Logo"
          className="absolute opacity-10 w-[500px] h-[500px] object-contain"
          style={{
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            filter: "blur(2px)"
          }}
        />

        <form className="w-full max-w-6xl bg-white shadow-xl rounded-xl p-10 space-y-12">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-4xl font-bold text-green-700 mb-2">Welcome TechVaseegrah</h1>
            <p className="text-lg font-bold text-gray-600">INTERNSHIP ADMISSION APPLICATION FORM</p>
          </div>

          {/* --- MODIFIED SECTION A --- */}
          <section className="border-t pt-8 mt-8">
    <h2 className="text-xl font-semibold mb-6 text-gray-800">SECTION A: PERSONAL INFORMATION</h2>
    <div className="flex flex-col md:flex-row gap-8">
      {/* Left side: Form fields */}
      <div className="flex-grow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Full Name (as per academic records)</label>
            <input type="text" required placeholder="Enter your full name" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black " />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Date of Birth</label>
            <input type="date" required placeholder="Select your date of birth" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-700 font-medium mb-2">Gender</label>
            <div className="flex flex-wrap gap-6">
              {['Male', 'Female', 'Other', 'Prefer not to say'].map((g) => (
                <label key={g} className="flex items-center gap-2 text-gray-700">
                  <input type="radio" name="gender" required />
                  {g}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Contact Number (with WhatsApp)</label>
            <input type="text" required placeholder="Enter your WhatsApp number" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Email Address</label>
            <input type="email" required placeholder="Enter your email address" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-700 font-medium mb-2">Residential Address</label>
            <textarea required placeholder="Enter your complete residential address" rows={3} className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
          </div>

          <div>
                <label className="block text-gray-700 font-medium mb-2">City</label>
                <input type="text"  required placeholder="City name" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
              </div>

          <div>
                <label className="block text-gray-700 font-medium mb-2">Pincode</label>
                <input type="text"  required placeholder="Pincode" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
              </div>     
        </div>
      </div>

      {/* Right side: Physical Photo Placeholder Box */}
      <div className="w-full md:w-56 flex-shrink-0">
    <div className="w-full">
      <div className="w-full h-64 border-2 border-gray-400 rounded-lg flex items-center justify-center text-gray-500 bg-gray-50">
        <p className="text-center text-sm md:text-base font-medium">
          Paste Photo Here
        </p>
      </div>
    </div>
  </div>
    </div>
  </section>


          {/* SECTION B */}
          <section className="border-t pt-8 mt-8">
            <h2 className="text-xl font-semibold mb-6 text-gray-800">SECTION B: EDUCATIONAL DETAILS</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Current Level of Study</label>
                <div className="flex gap-6">
                  {['Bachelor’s Degree', 'Master’s Degree'].map((lvl) => (
                    <label key={lvl} className="flex items-center gap-2 text-gray-700">
                      <input type="radio" name="level" required />
                      {lvl}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Course Name</label>
                <input type="text" required placeholder="e.g., B.Tech, B.Sc, M.Tech" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Major / Specialization</label>
                <input type="text" required placeholder="e.g., Computer Science" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Name of College / University</label>
                <input type="text" required placeholder="e.g., Anna University" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-gray-700 font-medium mb-2">Current Year of Study</label>
                <div className="flex flex-wrap gap-6">
                  {['1st Year', '2nd Year', '3rd Year', 'Final Year', 'Others'].map((yr) => (
                    <label key={yr} className="flex items-center gap-2 text-gray-700">
                      <input type="radio" name="year" required />
                      {yr}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">College ID / Register Number</label>
                <input type="text" required placeholder="Your college ID or roll number" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-gray-700 font-medium mb-2">Is this internship part of your academic requirement?</label>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 text-gray-700">
                    <input type="radio" name="academic" required />
                    Yes
                  </label>
                  <label className="flex items-center gap-2 text-gray-700">
                    <input type="radio" name="academic" />
                    No
                  </label>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION C */}
          <section className="border-t pt-8 mt-8">
            <h2 className="text-xl font-semibold mb-6 text-gray-800">SECTION C: INTERNSHIP PREFERENCES</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Preferred Departments / Functional Areas</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    'Finance', 'Marketing', 'Human Resources (HR)', 'Business Analytics', 'Operations',
                    'Content Writing / Media', 'Research & Development', 'Design / Creative',
                    'Technology & Software Development', 'Computer Science & IT',
                    'Artificial Intelligence (AI) & Machine Learning', 'Data Science / Data Analysis',
                    'Agriculture & Agribusiness', 'Food Science & Technology', 'Web Development', 'WebApp Development', 'Ui/Ux Designer'
                  ].map(area => (
                    <label key={area} className="flex items-center gap-2 text-gray-700">
                      <input type="checkbox" />
                      {area}
                    </label>
                  ))}
                </div>
                <input type="text" placeholder="Other (please specify)" className="w-full mt-4 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Preferred Mode of Internship</label>
                <div className="flex flex-wrap gap-6">
                  {['Remote / Online', 'In-Office', 'Hybrid'].map(mode => (
                    <label key={mode} className="flex items-center gap-2 text-gray-700">
                      <input type="radio" name="mode" required />
                      {mode}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Preferred Internship Duration</label>
                <div className="flex flex-wrap gap-6">
                  {['1 Week', '2 Weeks', '1 Month'].map(dur => (
                    <label key={dur} className="flex items-center gap-2 text-gray-700">
                      <input type="radio" name="duration" required />
                      {dur}
                    </label>
                  ))}
                  <input type="text" placeholder="Other (please specify)" className="w-64 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">From Date</label>
                <input type="date" required placeholder="Select start date" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">To Date</label>
                <input type="date" required placeholder="Select start date" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
              </div>
            </div>
          </section>

          {/* SECTION D */}
          <section className="border-t pt-8 mt-8">
            <h2 className="text-xl font-semibold mb-6 text-gray-800">SECTION D: SUPPORTING DOCUMENTS</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Upload Resume / CV (PDF or DOC)</label>
                <input type="file" accept=".pdf,.doc,.docx" className="w-full border border-gray-300 rounded-lg p-2" required />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Upload Bonafide Certificate / NOC (optional)</label>
                <input type="file" accept=".pdf,.doc,.docx" className="w-full border border-gray-300 rounded-lg p-2" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-gray-700 font-medium mb-2">LinkedIn Profile / Online Portfolio (optional)</label>
                <input type="url" placeholder="e.g., https://linkedin.com/in/yourprofile" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
              </div>
            </div>
          </section>

          {/* SECTION E */}
          <section className="border-t pt-8 mt-8">
            <h2 className="text-xl font-semibold mb-6 text-gray-800">SECTION E: DECLARATION</h2>
            <p className="text-gray-700 mb-4">
              I hereby declare that the information provided above is is accurate and complete to the best of my knowledge. I understand that any misrepresentation may result in the cancellation of my internship application.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Applicant Signature</label>
                <div className="border-b border-gray-400 h-10"></div>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Date</label>
                <input type="date" required placeholder="Select your date of birth" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black" />
              </div>
            </div>
          </section>

          <div className="text-center pt-6">
            <button type="submit" className="bg-black text-white px-8 py-3 rounded-lg font-semibold text-lg transition">
              Submit Application
            </button>
          </div>
        </form>
      </div>
    );
  };

  export default InternshipForm;