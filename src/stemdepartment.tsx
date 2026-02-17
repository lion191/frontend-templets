function StemPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-yellow-400 p-8 text-white">
      <h1 className="text-4xl font-bold capitalize"> STEM DEPARMENT </h1>

      <p className="mt-4 text-lg ">Welcome to the STEM department.</p>
      <div className="rounded-xl border-yelloe-400 outline-width: 1px border-2 p-4 mt-6 bg-white text-black shadow-xl">
        <p className="mt-4">
          <h1 className="text-2xl">About the department</h1>
          The STEM Department is dedicated to fostering a passion for science,
          technology, engineering, and mathematics. Our mission is to provide
          students with the knowledge and skills necessary to excel in these
          fields.
        </p>
        <p className="mt-4">
          <h1 className="text-2xl">Hours</h1>
          Monday-Friday: 8:00 AM - 5:00 PM
        </p>
        <p className="mt-4">
          <h1 className="text-2xl">Services</h1>
          We offer tutoring, workshops, and research opportunities to help
          students succeed in STEM fields.
        </p>
        <p className="mt-4">
          <h1 className="text-2xl">Contact Information</h1>
          Email: stem@school.edu
        </p>
      </div>
      <div className="mt-8">
        <h1 className="text-2xl font-bold">Resources</h1>
        <ul className=" mt-4">
          <li>
            <button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
              View Resources
            </button>
          </li>
          <li>
            <button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
              Academic Advisors
            </button>
          </li>
          <li>
            <button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
              Upcoming Events
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
export default StemPage;
