function StemPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-yellow-400 p-8 text-white">
      <h1 className="text-4xl font-bold capitalize"> Portal</h1>

      <p className="mt-4 text-lg">Welcome to the department portal.</p>
      <div>
        <p>
          <h1>About the department</h1>
          The STEM Department is dedicated to fostering a passion for science,
          technology, engineering, and mathematics. Our mission is to provide
          students with the knowledge and skills necessary to excel in these
          fields.
        </p>
        <p>
          <h1>Hours</h1>
          Monday-Friday: 8:00 AM - 5:00 PM
        </p>
        <p>
          <h1>Services</h1>
          We offer tutoring, workshops, and research opportunities to help
          students succeed in STEM fields.
        </p>
        <p>
          <h1>Contact Information</h1>
          Email: stem@school.edu
        </p>
      </div>
    </div>
  );
}
export default StemPage;
