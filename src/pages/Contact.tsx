const Contact = () => {
  return (
    <div className="container" style={{ marginTop: '40px', maxWidth: '600px' }}>
      <div className="card">
        <h2 className="page-title">Contact Us</h2>
        <div style={{ fontSize: '1.1rem', lineHeight: '2' }}>
          <p>
            <strong style={{ color: 'var(--primary-color)' }}>Phone:</strong> 08012345678
          </p>
          <p>
            <strong style={{ color: 'var(--primary-color)' }}>Email:</strong> villagemarket@gmail.com
          </p>
          <p>
            <strong style={{ color: 'var(--primary-color)' }}>Address:</strong> 123 Farm Road, Village Center
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
