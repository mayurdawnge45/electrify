export default function Footer() {
  return (
    <footer style={{ padding: '20px', borderTop: '1px solid #eee', marginTop: '60px', textAlign: 'center' }}>
      <p>&copy; {new Date().getFullYear()} Electrify Comfort. All rights reserved.</p>
    </footer>
  );
}